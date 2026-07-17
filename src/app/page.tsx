'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { nanoid } from 'nanoid'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import {
  Plus, MessageSquare, Trash2, Settings, Share2,
  Download, Upload, Bot, Menu, ArrowLeft, Users, Copy, Check,
  FileText, Phone, Video, Hash
} from 'lucide-react'
import { useConversations } from '@/lib/ai/use-conversations'
import { useProgressStore } from '@/lib/store/progress'
import { ChatInterface } from '@/components/ai/chat-interface'
import { AiSettings } from '@/components/ai/ai-settings'
import { encryptData, decryptData, generateId } from '@/lib/crypto'
import { P2PManager, P2PMessage, P2PStatus } from '@/lib/p2p'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/hooks/use-translation'

type View = 'chat' | 'settings' | 'p2p'

export default function Home() {
  const { t } = useTranslation()
  const { userName, avatar, setUserName, setAvatar } = useProgressStore()
  const { conversations, activeId, setActiveId, createConversation, deleteConversation } = useConversations()

  const [view, setView] = useState<View>('chat')
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [p2pOpen, setP2pOpen] = useState(false)
  const [p2pMode, setP2pMode] = useState<'group' | 'chat' | 'join'>('group')
  const [p2pRoomId, setP2pRoomId] = useState('')
  const [p2pStatus, setP2pStatus] = useState<P2PStatus>('idle')
  const [p2pConnections, setP2pConnections] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const [p2pMessages, setP2pMessages] = useState<{id: string, text: string, from: string, time: Date}[]>([])
  const [p2pInput, setP2pInput] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const p2pRef = useRef<P2PManager | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleStart = (name: string, selectedAvatar: string) => {
    setAvatar(selectedAvatar)
    setUserName(name)
  }

  const handleCreateChat = useCallback(() => {
    createConversation()
    setView('chat')
  }, [createConversation])

  const handleDeleteChat = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteConversation(id)
  }, [deleteConversation])

  const handleExportAll = async () => {
    try {
      const allData: any = {
        version: '1.0',
        exportedAt: Date.now(),
        conversations: JSON.parse(localStorage.getItem('ai-conversations-storage') || '{"state":{"conversations":[]}}').state.conversations,
        settings: JSON.parse(localStorage.getItem('ai-config-storage') || '{}'),
        progress: JSON.parse(localStorage.getItem('aweschool-progress') || '{}')
      }
      const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `aweschool-backup-${new Date().toISOString().slice(0,10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Բոլոր տվյալները արտահանվեցին')
    } catch (err) {
      toast.error('Արտահանումը ձախողվեց')
    }
  }

  const handleImportAll = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0]
      if (!file) return
      try {
        const text = await file.text()
        const data = JSON.parse(text)
        if (data.conversations) {
          const current = localStorage.getItem('ai-conversations-storage')
          if (current) {
            const parsed = JSON.parse(current)
            parsed.state.conversations = [...(data.conversations || []), ...parsed.state.conversations]
            localStorage.setItem('ai-conversations-storage', JSON.stringify(parsed))
          }
        }
        if (data.settings) {
          localStorage.setItem('ai-config-storage', JSON.stringify(data.settings))
        }
        if (data.progress) {
          localStorage.setItem('aweschool-progress', JSON.stringify(data.progress))
        }
        toast.success('Բոլոր տվյալները ներմուծվեցին')
        setTimeout(() => window.location.reload(), 500)
      } catch {
        toast.error('Ներմուծումը ձախողվեց')
      }
    }
    input.click()
  }

  const handleCreateP2PGroup = async () => {
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = (msg: P2PMessage, fromId: string) => {
        handleP2PMessage(msg, fromId)
      }
      manager.onConnectionChange = setP2pConnections
      const groupId = await manager.createGroup()
      setP2pRoomId(groupId)
      toast.success(`Խումբ ստեղծվեց: ${groupId}`)
    } catch (err) {
      toast.error('Խմբը ստեղծել չհաջողվեց')
    }
  }

  const handleCreateP2PChat = async () => {
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = (msg: P2PMessage, fromId: string) => {
        handleP2PMessage(msg, fromId)
      }
      manager.onConnectionChange = setP2pConnections
      const chatId = await manager.createChat()
      setP2pRoomId(chatId)
      toast.success(`Չատ ստեղծվեց: ${chatId}`)
    } catch (err) {
      toast.error('Չատը ստեղծել չհաջողվեց')
    }
  }

  const handleJoinP2P = async () => {
    if (!p2pRoomId) return
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = (msg: P2PMessage, fromId: string) => {
        handleP2PMessage(msg, fromId)
      }
      manager.onConnectionChange = setP2pConnections
      await manager.joinRoom(p2pRoomId)
      toast.success('Միացաւ')
    } catch (err) {
      toast.error('Միանալ չհաջողվեց')
    }
  }

  const handleP2PMessage = (msg: P2PMessage, fromId: string) => {
    const newMsg = {
      id: nanoid(),
      text: msg.type === 'text' ? msg.payload.content : `[${msg.type}]`,
      from: fromId,
      time: new Date(msg.timestamp)
    }
    setP2pMessages(prev => [...prev, newMsg])
  }

  const handleSendP2PMessage = () => {
    if (!p2pInput.trim() || !p2pRef.current) return
    const msg: P2PMessage = {
      type: 'text',
      payload: { content: p2pInput },
      senderId: p2pRef.current.localId || '',
      timestamp: Date.now()
    }
    const connections = p2pRef.current.getConnections()
    if (connections.length > 0) {
      p2pRef.current.broadcast(msg)
      setP2pMessages(prev => [...prev, {
        id: nanoid(),
        text: p2pInput,
        from: 'me',
        time: new Date()
      }])
      setP2pInput('')
    }
  }

  const handleSendFile = () => {
    if (!selectedFile || !p2pRef.current) return
    const reader = new FileReader()
    reader.onload = () => {
      const msg: P2PMessage = {
        type: 'file',
        payload: {
          name: selectedFile.name,
          size: selectedFile.size,
          data: reader.result as string
        },
        senderId: p2pRef.current!.localId || '',
        timestamp: Date.now()
      }
      p2pRef.current!.broadcast(msg)
      toast.success('Ֆայլը ուղարկվեց')
      setSelectedFile(null)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleCopyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(p2pRoomId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast.success('ID-ն պատճենվեց')
    } catch {
      toast.error('Պատճենել չհաջողվեց')
    }
  }

  useEffect(() => {
    return () => {
      p2pRef.current?.destroy()
    }
  }, [])

  if (!mounted) {
    return null
  }

  if (!userName) {
    return <WelcomeScreen onStart={handleStart} />
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-border md:flex md:flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-3xl">{avatar || '🎓'}</div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                AWESchool
              </h1>
              <p className="text-xs text-muted-foreground">AI Ուսուցիչ</p>
            </div>
          </div>
          <Button onClick={handleCreateChat} className="w-full justify-start gap-2" variant="secondary">
            <Plus className="h-4 w-4" /> Նոր զրույց
          </Button>
        </div>

        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-1">
            {conversations.length === 0 && (
              <p className="px-2 py-4 text-center text-sm text-muted-foreground">
                Դեռ զրույցներ չկան
              </p>
            )}
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => { setActiveId(c.id); setView('chat') }}
                className={cn(
                  'group flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-left transition-colors',
                  c.id === activeId ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                )}
              >
                <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
                <span className="flex-1 truncate">{c.title}</span>
                <button
                  onClick={(e) => handleDeleteChat(c.id, e)}
                  className="shrink-0 text-muted-foreground opacity-0 transition hover:text-destructive group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </button>
            ))}
          </div>
        </ScrollArea>

        <div className="p-3 border-t border-border space-y-2">
          <Button variant="ghost" size="sm" onClick={() => setP2pOpen(true)} className="w-full justify-start gap-2">
            <Users className="h-4 w-4" /> P2P Կիսվել
          </Button>
          <Button variant="ghost" size="sm" onClick={handleExportAll} className="w-full justify-start gap-2">
            <Download className="h-4 w-4" /> Աpexպորտ
          </Button>
          <Button variant="ghost" size="sm" onClick={handleImportAll} className="w-full justify-start gap-2">
            <Upload className="h-4 w-4" /> Ներմուծում
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setView('settings')} className="w-full justify-start gap-2">
            <Settings className="h-4 w-4" /> Կարգավորումներ
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {view === 'settings' ? (
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto p-4">
              <Button variant="ghost" onClick={() => setView('chat')} className="mb-4 gap-2">
                <ArrowLeft className="w-4 h-4" /> Հետ
              </Button>
              <AiSettings />
            </div>
          </div>
        ) : (
          <>
            {/* Mobile Header */}
            <header className="flex items-center gap-2 p-3 border-b border-border md:hidden">
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl">{avatar || '🎓'}</div>
                      <div>
                        <h1 className="text-lg font-bold">AWESchool</h1>
                        <p className="text-xs text-muted-foreground">AI Ուսուցիչ</p>
                      </div>
                    </div>
                    <Button onClick={handleCreateChat} className="w-full justify-start gap-2" variant="secondary">
                      <Plus className="h-4 w-4" /> Նոր զրույց
                    </Button>
                  </div>
                  <ScrollArea className="h-[calc(100vh-200px)] p-2">
                    <div className="flex flex-col gap-1">
                      {conversations.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => { setActiveId(c.id); setSidebarOpen(false); setView('chat') }}
                          className={cn(
                            'group flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-left',
                            c.id === activeId ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                          )}
                        >
                          <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
                          <span className="flex-1 truncate">{c.title}</span>
                          <button
                            onClick={(e) => handleDeleteChat(c.id, e)}
                            className="shrink-0 text-muted-foreground"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                  <div className="p-3 border-t border-border space-y-2">
                    <Button variant="ghost" size="sm" onClick={() => { setP2pOpen(true); setSidebarOpen(false) }} className="w-full justify-start gap-2">
                      <Users className="h-4 w-4" /> P2P Կիսվել
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { handleExportAll(); setSidebarOpen(false) }} className="w-full justify-start gap-2">
                      <Download className="h-4 w-4" /> Աpexպորտ
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { handleImportAll(); setSidebarOpen(false) }} className="w-full justify-start gap-2">
                      <Upload className="h-4 w-4" /> Ներմուծում
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { setView('settings'); setSidebarOpen(false) }} className="w-full justify-start gap-2">
                      <Settings className="h-4 w-4" /> Կարգավորումներ
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
              <div className="flex-1">
                <h1 className="font-bold text-lg">AWESchool</h1>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setP2pOpen(true)}>
                <Share2 className="h-5 w-5" />
              </Button>
            </header>
            <ChatInterface />
          </>
        )}
      </main>

      {/* Instant Export/Import Dialogs */}
      <Dialog open={false} onOpenChange={() => {}}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Աpexպորտ / Ներմուծում</DialogTitle>
            <DialogDescription>
              Բոլոր տվյալները արտահանվում/ներմուծվում են անմիջապես
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center cursor-pointer hover:bg-accent" onClick={handleExportAll}>
                <Download className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <p className="font-medium">Արտահանել բոլորը</p>
                <p className="text-xs text-muted-foreground">Chat, Settings, Progress</p>
              </Card>
              <Card className="p-4 text-center cursor-pointer hover:bg-accent" onClick={handleImportAll}>
                <Upload className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium">Ներմուծել բոլորը</p>
                <p className="text-xs text-muted-foreground">Ընտրիր JSON ֆայլ</p>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* P2P Dialog with 3 Tabs */}
      <Dialog open={p2pOpen} onOpenChange={setP2pOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>P2P Կիսվել</DialogTitle>
            <DialogDescription>
              Անվտանգ P2P կապ՝ ծածկագրավորմամբ
            </DialogDescription>
          </DialogHeader>
          <Tabs value={p2pMode} onValueChange={(v) => setP2pMode(v as any)} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="group" className="gap-1.5">
                <Hash className="h-4 w-4" /> Խումբ
              </TabsTrigger>
              <TabsTrigger value="chat" className="gap-1.5">
                <MessageSquare className="h-4 w-4" /> Չատ
              </TabsTrigger>
              <TabsTrigger value="join" className="gap-1.5">
                <Users className="h-4 w-4" /> Միանալ
              </TabsTrigger>
            </TabsList>

            <TabsContent value="group" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium"> Խումբ ստեղծել</p>
                  <p className="text-xs text-muted-foreground">Ժամանակավոր ID (ap2p-gp-XXXXXXXX)</p>
                </div>
                {!p2pRoomId ? (
                  <Button onClick={handleCreateP2PGroup} size="sm">
                    <Hash className="h-4 w-4 mr-1" /> Ստեղծել
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Input value={p2pRoomId} readOnly className="font-mono text-xs w-40" />
                    <Button variant="outline" size="icon" onClick={handleCopyRoomId}>
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </Button>
                  </div>
                )}
              </div>
              {p2pRoomId && p2pRoomId.startsWith('ap2p-gp-') && (
                <P2PChatArea
                  connections={p2pConnections}
                  messages={p2pMessages}
                  input={p2pInput}
                  onInputChange={setP2pInput}
                  onSend={handleSendP2PMessage}
                  onFileSelect={setSelectedFile}
                  onSendFile={handleSendFile}
                  selectedFile={selectedFile}
                />
              )}
            </TabsContent>

            <TabsContent value="chat" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Չատ ստեղծել</p>
                  <p className="text-xs text-muted-foreground">Մշակուն ID (ap2p-ct-XXXXXXXXXXXX)</p>
                </div>
                {!p2pRoomId ? (
                  <Button onClick={handleCreateP2PChat} size="sm">
                    <MessageSquare className="h-4 w-4 mr-1" /> Ստեղծել
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Input value={p2pRoomId} readOnly className="font-mono text-xs w-40" />
                    <Button variant="outline" size="icon" onClick={handleCopyRoomId}>
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </Button>
                  </div>
                )}
              </div>
              {p2pRoomId && p2pRoomId.startsWith('ap2p-ct-') && (
                <P2PChatArea
                  connections={p2pConnections}
                  messages={p2pMessages}
                  input={p2pInput}
                  onInputChange={setP2pInput}
                  onSend={handleSendP2PMessage}
                  onFileSelect={setSelectedFile}
                  onSendFile={handleSendFile}
                  selectedFile={selectedFile}
                />
              )}
            </TabsContent>

            <TabsContent value="join" className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label>Մուտքագրիր ID-ն</Label>
                  <Input
                    value={p2pRoomId}
                    onChange={(e) => setP2pRoomId(e.target.value)}
                    placeholder="ap2p-gp-... կամ ap2p-ct-..."
                    className="font-mono"
                  />
                </div>
                <Button onClick={handleJoinP2P} className="w-full" disabled={!p2pRoomId}>
                  Մտնել
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function P2PChatArea({
  connections, messages, input, onInputChange, onSend, onFileSelect, onSendFile, selectedFile
}: {
  connections: string[]
  messages: {id: string, text: string, from: string, time: Date}[]
  input: string
  onInputChange: (v: string) => void
  onSend: () => void
  onFileSelect: (f: File | null) => void
  onSendFile: () => void
  selectedFile: File | null
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="space-y-3 border-t pt-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className={`w-2 h-2 rounded-full ${connections.length > 0 ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
        {connections.length > 0 ? `${connections.length} կապակցված` : 'Սպասում կապին...'}
      </div>
      <ScrollArea className="h-40 border rounded-md p-2">
        {messages.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">Չատը սկսվել է</p>}
        {messages.map((m) => (
          <div key={m.id} className={`text-sm mb-1 ${m.from === 'me' ? 'text-right' : 'text-left'}`}>
            <span className={m.from === 'me' ? 'text-violet-600' : 'text-blue-600'}>
              {m.from === 'me' ? 'Դու' : m.from.slice(0, 8)}
            </span>
            <span className="ml-2">{m.text}</span>
          </div>
        ))}
      </ScrollArea>
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onSend() }}
          placeholder="Հաղորդագրություն..."
          className="flex-1"
        />
        <Button onClick={onSend} size="icon">Ուղարկել</Button>
      </div>
      <div className="flex gap-2">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => onFileSelect(e.target.files?.[0] || null)}
        />
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="flex-1">
          <FileText className="h-4 w-4 mr-1" /> Ֆայլ
        </Button>
        {selectedFile && (
          <Button size="sm" onClick={onSendFile} className="flex-1">
            Ուղարկել {selectedFile.name}
          </Button>
        )}
      </div>
    </div>
  )
}

function WelcomeScreen({ onStart }: { onStart: (name: string, avatar: string) => void }) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('🦊')
  const [step, setStep] = useState<'name' | 'avatar'>('name')

  const handleNext = () => {
    if (name.trim()) {
      setStep('avatar')
    }
  }

  const handleStart = () => {
    onStart(name.trim(), selectedAvatar)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-200 via-purple-100 to-pink-100 relative overflow-hidden"
      style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, #d8b4fe 0%, transparent 50%), radial-gradient(circle at 120% 80%, #93c5fd 0%, transparent 50%)' }}>

      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-pink-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[45vw] h-[45vw] bg-indigo-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="max-w-md w-full relative z-10"
      >
        <Card className="p-6 md:p-8 text-center pt-8">
          <div className="text-7xl mb-4">🤖</div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            AWESchool AI
          </h1>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            Քո անհատական AI ուսուցիչը՝ ապահով և հզոր։
          </p>

          {step === 'name' ? (
            <div className="space-y-3">
              <Input
                placeholder={t('welcome.name_placeholder')}
                className="text-center text-base md:text-lg py-4 md:py-6"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleNext() }}
                autoFocus
              />
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-base md:text-lg py-4 md:py-6"
                onClick={handleNext}
                disabled={!name.trim()}
              >
                Հաջորդը →
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-sm text-gray-600 mb-3">Ընտրիր քո ավատարը</div>
              <div className="grid grid-cols-5 gap-2">
                {['🦊', '🐼', '🦁', '🐯', '🦄', '🐸', '🐵', '🐰', '🐱', '🐶', '🦉', '🐙', '🦋', '🐢', '🦜'].map((av) => (
                  <button
                    key={av}
                    onClick={() => setSelectedAvatar(av)}
                    className={`text-3xl p-2 rounded-lg transition-all ${
                      selectedAvatar === av
                        ? 'bg-violet-100 ring-2 ring-violet-500 scale-110'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-base md:text-lg py-4 md:py-6"
                onClick={handleStart}
              >
                Սկսել 🚀
              </Button>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  )
}
