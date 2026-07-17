'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import {
  Plus, MessageSquare, Trash2, Settings, Share2,
  Download, Upload, Bot, Menu, ArrowLeft, Users, Copy, Check
} from 'lucide-react'
import { useConversations } from '@/lib/ai/use-conversations'
import { useProgressStore } from '@/lib/store/progress'
import { ChatInterface } from '@/components/ai/chat-interface'
import { AiSettings } from '@/components/ai/ai-settings'
import { encryptData, decryptData } from '@/lib/crypto'
import { P2PManager } from '@/lib/p2p'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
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
  const [exportOpen, setExportOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [p2pMode, setP2pMode] = useState<'create' | 'join'>('create')
  const [p2pRoomId, setP2pRoomId] = useState('')
  const [p2pStatus, setP2pStatus] = useState<string>('idle')
  const [exportPassword, setExportPassword] = useState('')
  const [importPassword, setImportPassword] = useState('')
  const [importData, setImportData] = useState('')
  const [copied, setCopied] = useState(false)
  const [shareKey, setShareKey] = useState('')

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

  const handleExportConversations = async () => {
    if (!exportPassword) {
      toast.error(t('file.password_required') || 'Password is required')
      return
    }
    try {
      const data = JSON.stringify({ conversations, exportedAt: Date.now() })
      const encrypted = await encryptData(data, exportPassword)
      const blob = new Blob([encrypted], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `awe-chats-${new Date().toISOString().slice(0,10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      toast.success(t('file.exported') || 'Exported successfully')
      setExportOpen(false)
      setExportPassword('')
    } catch (err) {
      toast.error(t('file.export_error') || 'Export failed')
    }
  }

  const handleExportSettings = async () => {
    if (!exportPassword) {
      toast.error(t('file.password_required') || 'Password is required')
      return
    }
    try {
      const aiConfig = localStorage.getItem('ai-config-storage')
      const data = JSON.stringify({ settings: JSON.parse(aiConfig || '{}'), exportedAt: Date.now() })
      const encrypted = await encryptData(data, exportPassword)
      const blob = new Blob([encrypted], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `awe-settings-${new Date().toISOString().slice(0,10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      toast.success(t('file.exported') || 'Exported successfully')
      setExportOpen(false)
      setExportPassword('')
    } catch (err) {
      toast.error(t('file.export_error') || 'Export failed')
    }
  }

  const handleImportConversations = async () => {
    if (!importPassword || !importData) {
      toast.error(t('file.password_required') || 'Password and data are required')
      return
    }
    try {
      const decrypted = await decryptData(importData, importPassword)
      const data = JSON.parse(decrypted)
      if (data.conversations && Array.isArray(data.conversations)) {
        const current = localStorage.getItem('ai-conversations-storage')
        if (current) {
          const parsed = JSON.parse(current)
          const existingIds = new Set(parsed.state.conversations.map((c: any) => c.id))
          const newConversations = data.conversations.filter((c: any) => !existingIds.has(c.id))
          parsed.state.conversations = [...newConversations, ...parsed.state.conversations]
          localStorage.setItem('ai-conversations-storage', JSON.stringify(parsed))
          toast.success(t('file.imported') || 'Imported successfully')
          setTimeout(() => window.location.reload(), 500)
        }
      } else {
        toast.error(t('file.invalid') || 'Invalid data format')
      }
    } catch (err) {
      toast.error(t('file.decrypt_error') || 'Decryption failed. Wrong password?')
    }
  }

  const handleImportSettings = async () => {
    if (!importPassword || !importData) {
      toast.error(t('file.password_required') || 'Password and data are required')
      return
    }
    try {
      const decrypted = await decryptData(importData, importPassword)
      const data = JSON.parse(decrypted)
      if (data.settings) {
        localStorage.setItem('ai-config-storage', JSON.stringify(data.settings))
        toast.success(t('file.imported') || 'Imported successfully')
        setTimeout(() => window.location.reload(), 500)
      } else {
        toast.error(t('file.invalid') || 'Invalid data format')
      }
    } catch (err) {
      toast.error(t('file.decrypt_error') || 'Decryption failed. Wrong password?')
    }
  }

  const handleCreateP2P = async () => {
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = (data) => {
        if (data.type === 'chat' && data.payload) {
          toast.info(`Peer: ${data.payload.content}`)
        }
      }
      const roomId = await manager.createRoom()
      setP2pRoomId(roomId)
      setShareKey(roomId)
    } catch (err) {
      toast.error('Failed to create P2P room')
    }
  }

  const handleJoinP2P = async () => {
    if (!p2pRoomId) return
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = (data) => {
        if (data.type === 'chat' && data.payload) {
          toast.info(`Peer: ${data.payload.content}`)
        }
      }
      await manager.joinRoom(p2pRoomId)
    } catch (err) {
      toast.error('Failed to join P2P room')
    }
  }

  const handleCopyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(p2pRoomId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast.success('Room ID copied')
    } catch {
      toast.error('Failed to copy')
    }
  }

  const handleShareChat = () => {
    if (navigator.share) {
      navigator.share({
        title: 'AWESchool Chat',
        text: `Join my AI chat: ${shareKey || p2pRoomId}`,
      })
    } else {
      handleCopyRoomId()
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
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)} className="w-full justify-start gap-2">
            <Download className="h-4 w-4" /> Աpexպորտ
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setImportOpen(true)} className="w-full justify-start gap-2">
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
                    <Button variant="ghost" size="sm" onClick={() => { setExportOpen(true); setSidebarOpen(false) }} className="w-full justify-start gap-2">
                      <Download className="h-4 w-4" /> Աpexպորտ
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { setImportOpen(true); setSidebarOpen(false) }} className="w-full justify-start gap-2">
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

      {/* Export Dialog */}
      <Dialog open={exportOpen} onOpenChange={setExportOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Աpexպորտ</DialogTitle>
            <DialogDescription>
              Ներմուծիր ծածկագրավորման գաղտնաբառ և ընտրիր տվյալները արտահանելու համար։
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Գաղտնաբառ (encryption)</Label>
              <Input
                type="password"
                value={exportPassword}
                onChange={(e) => setExportPassword(e.target.value)}
                placeholder="Enter encryption password"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleExportConversations} className="flex-1">
                <Download className="h-4 w-4 mr-2" /> Զրույցներ
              </Button>
              <Button onClick={handleExportSettings} variant="outline" className="flex-1">
                <Settings className="h-4 w-4 mr-2" /> Կարգավորումներ
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Import Dialog */}
      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ներմուծում</DialogTitle>
            <DialogDescription>
              Ներմուծիր ծածկագրավորման գաղտնաբառ և տվյալները։
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Գաղտնաբառ</Label>
              <Input
                type="password"
                value={importPassword}
                onChange={(e) => setImportPassword(e.target.value)}
                placeholder="Enter decryption password"
              />
            </div>
            <div>
              <Label>Տվյալներ (JSON)</Label>
              <Textarea
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                placeholder="Paste encrypted JSON here"
                rows={4}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleImportConversations} className="flex-1">
                <Upload className="h-4 w-4 mr-2" /> Զրույցներ
              </Button>
              <Button onClick={handleImportSettings} variant="outline" className="flex-1">
                <Settings className="h-4 w-4 mr-2" /> Կարգավորումներ
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* P2P Dialog */}
      <Dialog open={p2pOpen} onOpenChange={setP2pOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>P2P Կիսվել</DialogTitle>
            <DialogDescription>
              Կիսիր քո զրույցը ուղիղ P2P կապով՝ առանց սերվերի։
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={p2pMode === 'create' ? 'default' : 'outline'}
                onClick={() => setP2pMode('create')}
                className="flex-1"
              >
                Ստեղծել սենյակ
              </Button>
              <Button
                variant={p2pMode === 'join' ? 'default' : 'outline'}
                onClick={() => setP2pMode('join')}
                className="flex-1"
              >
                Մտնել սենյակ
              </Button>
            </div>

            {p2pMode === 'create' && (
              <div className="space-y-3">
                {!p2pRoomId ? (
                  <Button onClick={handleCreateP2P} className="w-full">
                    <Users className="h-4 w-4 mr-2" /> Ստեղծել P2P սենյակ
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Input value={p2pRoomId} readOnly className="font-mono text-sm" />
                      <Button variant="outline" size="icon" onClick={handleCopyRoomId}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className={`w-2 h-2 rounded-full ${p2pStatus === 'connected' ? 'bg-green-500' : p2pStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' : 'bg-gray-400'}`} />
                      {p2pStatus === 'connected' ? 'Կապը հաստատված է' : p2pStatus === 'connecting' ? 'Կապի մշակում...' : 'Սպասում կապին'}
                    </div>
                    <Button onClick={handleShareChat} className="w-full">
                      <Share2 className="h-4 w-4 mr-2" /> Կիսվել
                    </Button>
                  </div>
                )}
              </div>
            )}

            {p2pMode === 'join' && (
              <div className="space-y-3">
                <Input
                  value={p2pRoomId}
                  onChange={(e) => setP2pRoomId(e.target.value)}
                  placeholder="Մուտքագրիր սենյակի ID-ն"
                  className="font-mono"
                />
                <Button onClick={handleJoinP2P} className="w-full" disabled={!p2pRoomId}>
                  Մտնել սենյակ
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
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
            Քո անհատական AI ուսուցիչը՝ ամենադասավանելի և ապահով։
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
