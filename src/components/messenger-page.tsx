'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { nanoid } from 'nanoid'
import { toast } from 'sonner'
import {
  Hash, MessageSquare, Users, Plus, Copy, Check, Send, FileText, Phone, Video,
  X, Monitor, Share2, Radio,
} from 'lucide-react'
import { P2PManager, P2PMessage, P2PStatus, getP2PMessageHistory, saveP2PMessage,
  clearP2PHistory, encryptMessage } from '@/lib/p2p'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type P2PSessionType = 'group' | 'chat' | null

function MessengerInner() {
  const [mounted, setMounted] = useState(false)
  const [p2pMode, setP2pMode] = useState<'group' | 'chat' | 'join'>('group')
  const [p2pRoomId, setP2pRoomId] = useState('')
  const [p2pStatus, setP2pStatus] = useState<P2PStatus>('idle')
  const [p2pConnections, setP2pConnections] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const [p2pMessages, setP2pMessages] = useState<{ id: string; text: string; from: string; time: Date }[]>([])
  const [p2pInput, setP2pInput] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [activeSession, setActiveSession] = useState<{ type: P2PSessionType; id: string } | null>(null)
  const [inCall, setInCall] = useState(false)
  const [inScreenShare, setInScreenShare] = useState(false)
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [remoteScreenStream, setRemoteScreenStream] = useState<MediaStream | null>(null)
  const [encrypt, setEncrypt] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const p2pRef = useRef<P2PManager | null>(null)
  const localVideoRef = useRef<HTMLVideoElement>(null)
  const remoteVideoRef = useRef<HTMLVideoElement>(null)
  const remoteScreenVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const saved = localStorage.getItem('p2p-active-session')
    if (saved) {
      try {
        const s = JSON.parse(saved)
        setActiveSession(s)
        setP2pRoomId(s.id)
        setP2pMode(s.type === 'group' ? 'group' : 'chat')
      } catch {}
    }
  }, [])

  const saveSession = (type: P2PSessionType, id: string) => {
    const s = { type, id }
    setActiveSession(s)
    localStorage.setItem('p2p-active-session', JSON.stringify(s))
  }
  const clearSession = () => {
    setActiveSession(null)
    localStorage.removeItem('p2p-active-session')
  }

  const handleP2PMessage = (msg: P2PMessage, fromId: string) => {
    const newMsg = {
      id: nanoid(),
      text: msg.type === 'text' ? msg.payload.content : `[${msg.type}]`,
      from: fromId,
      time: new Date(msg.timestamp),
    }
    setP2pMessages((prev) => [...prev, newMsg])
    saveP2PMessage(p2pRoomId, msg)
  }

  const reconnectP2P = useCallback(async () => {
    if (!activeSession?.id) return
    try {
      const manager = new P2PManager()
      p2pRef.current = manager
      manager.onStatusChange = setP2pStatus
      manager.onMessage = handleP2PMessage
      manager.onConnectionChange = setP2pConnections
      await manager.joinRoom(activeSession.id)
      toast.success('Auto-connected')
    } catch {
      toast.error('Auto-connect failed')
    }
  }, [activeSession])

  useEffect(() => {
    if (activeSession && p2pStatus === 'idle' && mounted) reconnectP2P()
  }, [activeSession, mounted, p2pStatus, reconnectP2P])

  const setupManager = () => {
    const manager = new P2PManager()
    p2pRef.current = manager
    manager.onStatusChange = setP2pStatus
    manager.onMessage = handleP2PMessage
    manager.onConnectionChange = setP2pConnections
    manager.onRemoteStream = (stream) => {
      setRemoteStream(stream)
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = stream
    }
    return manager
  }

  const handleCreateGroup = async () => {
    try {
      const manager = setupManager()
      const id = await manager.createGroup()
      setP2pRoomId(id)
      saveSession('group', id)
      setP2pMode('group')
      loadHistory(id)
      toast.success(`Group created: ${id}`)
    } catch { toast.error('Group not created') }
  }

  const handleCreateChat = async () => {
    try {
      const manager = setupManager()
      const id = await manager.createChat()
      setP2pRoomId(id)
      saveSession('chat', id)
      setP2pMode('chat')
      loadHistory(id)
      toast.success(`Chat created: ${id}`)
    } catch { toast.error('Chat not created') }
  }

  const handleJoin = async () => {
    if (!p2pRoomId) return
    try {
      const manager = setupManager()
      await manager.joinRoom(p2pRoomId)
      const type = p2pRoomId.startsWith('ap2p-gp-') ? 'group' : 'chat'
      saveSession(type, p2pRoomId)
      setP2pMode(type)
      loadHistory(p2pRoomId)
      toast.success('Joined')
    } catch { toast.error('Join failed') }
  }

  const loadHistory = (roomId: string) => {
    const history = getP2PMessageHistory(roomId)
    setP2pMessages(history.map((m: P2PMessage) => ({
      id: nanoid(),
      text: m.type === 'text' ? m.payload.content : `[${m.type}]`,
      from: m.senderId,
      time: new Date(m.timestamp),
    })))
  }

  const handleSend = async () => {
    if (!p2pInput.trim() || !p2pRef.current) return
    let content = p2pInput
    let encrypted = false
    if (encrypt && p2pRef.current.localId) {
      try {
        content = await encryptMessage(p2pInput, p2pRef.current.localId)
        encrypted = true
      } catch {}
    }
    const msg: P2PMessage = {
      id: nanoid(),
      type: 'text',
      payload: { content },
      senderId: p2pRef.current.localId || '',
      timestamp: Date.now(),
      encrypted,
    }
    if (p2pRef.current.getConnections().length > 0) {
      p2pRef.current.broadcast(msg)
      saveP2PMessage(p2pRoomId, msg)
      setP2pMessages((prev) => [...prev, { id: nanoid(), text: p2pInput, from: 'me', time: new Date() }])
      setP2pInput('')
    } else {
      toast.error('No connection')
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(p2pRoomId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast.success('ID copied')
    } catch { toast.error('Copy failed') }
  }

  const handleClose = () => {
    p2pRef.current?.destroy()
    p2pRef.current = null
    setP2pRoomId('')
    setP2pStatus('idle')
    setP2pConnections([])
    setP2pMessages([])
    setP2pInput('')
    setInCall(false)
    setInScreenShare(false)
    clearSession()
  }

  const inviteUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/messenger?room=${encodeURIComponent(p2pRoomId)}`
    : ''

  const handleInvite = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: 'AWESchool P2P', text: 'Join my P2P room.', url: inviteUrl })
      } else {
        await navigator.clipboard.writeText(inviteUrl)
        toast.success('Invite link copied')
      }
    } catch {}
  }

  if (!mounted) return null

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Radio className="h-6 w-6 text-[#229ED9]" /> P2P Messenger
        </h1>
        <span className="text-xs text-muted-foreground">End-to-end encrypted · PeerJS</span>
      </div>

      {!activeSession ? (
        <Card className="p-6">
          <Tabs value={p2pMode} onValueChange={(v) => setP2pMode(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="group" className="gap-1"><Hash className="h-4 w-4" /> Group</TabsTrigger>
              <TabsTrigger value="chat" className="gap-1"><MessageSquare className="h-4 w-4" /> Chat</TabsTrigger>
              <TabsTrigger value="join" className="gap-1"><Users className="h-4 w-4" /> Join</TabsTrigger>
            </TabsList>
            <TabsContent value="group" className="space-y-3 pt-3">
              <p className="text-sm text-muted-foreground">Create a secure group room with an encrypted P2P code.</p>
              <Button onClick={handleCreateGroup} className="w-full gap-2"><Plus className="h-4 w-4" /> Create group</Button>
            </TabsContent>
            <TabsContent value="chat" className="space-y-3 pt-3">
              <p className="text-sm text-muted-foreground">Private one-to-one chat with a secure code.</p>
              <Button onClick={handleCreateChat} className="w-full gap-2"><MessageSquare className="h-4 w-4" /> Create chat</Button>
            </TabsContent>
            <TabsContent value="join" className="space-y-3 pt-3">
              <Input value={p2pRoomId} onChange={(e) => setP2pRoomId(e.target.value)} placeholder="awp-xxxx-xxxx or ap2p-gp-..." />
              <Button onClick={handleJoin} disabled={!p2pRoomId} className="w-full">Join</Button>
            </TabsContent>
          </Tabs>
          <div className="mt-4 flex items-center gap-2">
            <Button variant="outline" className="flex-1 gap-2 bg-[#229ED9] text-white hover:bg-[#1c8fc0]" onClick={handleInvite} disabled={!p2pRoomId}>
              <Share2 className="h-4 w-4" /> Invite
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="flex h-[70vh] flex-col overflow-hidden border-border bg-[#f0f2f5] dark:bg-[#17212b]">
          <div className="flex items-center justify-between border-b border-border bg-[#229ED9] px-3 py-2 text-white">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${p2pConnections.length ? 'bg-green-300' : 'bg-yellow-300 animate-pulse'}`} />
              <span className="font-mono text-xs">{p2pRoomId}</span>
            </div>
            <div className="flex items-center gap-1">
              <Button size="icon" variant="ghost" onClick={handleCopy}><Copy className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" onClick={handleInvite}><Share2 className="h-4 w-4 text-[#229ED9]" /></Button>
              <Button size="icon" variant="ghost" onClick={handleClose}><X className="h-4 w-4" /></Button>
            </div>
          </div>

          {(inCall || inScreenShare) && (
            <div className="grid grid-cols-2 gap-2 border-b border-border p-2">
              {localStream && <video ref={localVideoRef} autoPlay muted playsInline className="h-28 w-full rounded bg-black object-cover" />}
              {remoteStream && <video ref={remoteVideoRef} autoPlay playsInline className="h-28 w-full rounded bg-black object-cover" />}
              {remoteScreenStream && <video ref={remoteScreenVideoRef} autoPlay playsInline className="col-span-2 h-40 w-full rounded bg-black object-contain" />}
            </div>
          )}

          <ScrollArea className="flex-1 bg-[#e6ebee] p-3 dark:bg-[#0e1621]">
            {p2pMessages.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">Chat started. Send a message.</p>
            ) : (
              p2pMessages.map((m) => (
                <div key={m.id} className={`mb-1.5 flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
                      m.from === 'me'
                        ? 'rounded-br-md bg-[#229ED9] text-white'
                        : 'rounded-bl-md bg-white text-gray-900 dark:bg-[#182533] dark:text-gray-100'
                    }`}
                  >
                    {m.from !== 'me' && (
                      <span className="block text-[11px] font-semibold text-[#229ED9]">
                        {m.from.slice(0, 12)}
                      </span>
                    )}
                    <span className="whitespace-pre-wrap break-words">{m.text}</span>
                    <span className={`ml-2 inline-block text-[10px] ${m.from === 'me' ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {m.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </ScrollArea>

          <div className="border-t border-border bg-[#f0f2f5] p-2 dark:bg-[#17212b]">
            <div className="flex items-center gap-2">
              <button onClick={() => setEncrypt((v) => !v)} className={`shrink-0 rounded-full px-2 py-1 text-[10px] ${encrypt ? 'bg-green-600/20 text-green-500' : 'bg-muted text-muted-foreground'}`} title="AES-GCM encryption">
                {encrypt ? '🔒' : '🔓'}
              </button>
              <input ref={fileInputRef} type="file" className="hidden" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} />
              <Button variant="ghost" size="icon" className="shrink-0" onClick={() => fileInputRef.current?.click()}><FileText className="h-4 w-4" /></Button>
              {!inCall ? (
                <Button variant="ghost" size="icon" className="shrink-0" onClick={async () => { const c = p2pRef.current?.getConnections(); if (c && c[0]) { await p2pRef.current?.startCall(c[0], true, true); setInCall(true) } }}><Phone className="h-4 w-4" /></Button>
              ) : (
                <Button variant="ghost" size="icon" className="shrink-0 text-red-500" onClick={() => { p2pRef.current?.endAllCalls(); setInCall(false); setRemoteStream(null) }}><X className="h-4 w-4" /></Button>
              )}
              <Button variant="ghost" size="icon" className="shrink-0" onClick={async () => { const c = p2pRef.current?.getConnections(); if (c && c[0]) { await p2pRef.current?.startScreenShare(c[0]); setInScreenShare(true) } }}><Monitor className="h-4 w-4" /></Button>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Input value={p2pInput} onChange={(e) => setP2pInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }} placeholder="Message..." className="rounded-full border-border bg-white dark:bg-[#0e1621]" />
              <Button onClick={handleSend} size="icon" className="shrink-0 rounded-full bg-[#229ED9] hover:bg-[#1c8fc0]"><Send className="h-4 w-4" /></Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default function MessengerPage() {
  return (
    <AppLayout>
      <MessengerInner />
    </AppLayout>
  )
}
