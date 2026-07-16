'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Peer, { DataConnection } from 'peerjs'
import { Copy, Link2, Save, Send, Upload, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

type Message = { from: 'me' | 'peer' | 'system'; text: string; file?: string }

const makeId = () => `awe-p2p-${Math.random().toString(36).slice(2, 10)}`

export default function MessengerPage() {
  const peerRef = useRef<Peer | null>(null)
  const connectionRef = useRef<DataConnection | null>(null)
  const [peerId, setPeerId] = useState('')
  const [remoteId, setRemoteId] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [connected, setConnected] = useState(false)
  const [saved, setSaved] = useState(false)

  const attachConnection = useCallback((connection: DataConnection) => {
    connectionRef.current = connection
    connection.on('open', () => {
      setConnected(true)
      setMessages((items) => [...items, { from: 'system', text: 'Կապը հաստատվեց։' }])
    })
    connection.on('data', (data) => {
      const incoming = data as { type: string; text?: string; name?: string; content?: string }
      if (incoming.type === 'save-request') {
        setMessages((items) => [...items, { from: 'system', text: 'Մասնակիցը խնդրում է պահպանել զրույցը։ Սեղմիր «Պահպանել», եթե համաձայն ես։' }])
      } else if (incoming.type === 'file') {
        setMessages((items) => [...items, { from: 'peer', text: `Ֆայլ՝ ${incoming.name || 'անունгүй'}`, file: incoming.content }])
      } else if (incoming.text) {
        setMessages((items) => [...items, { from: 'peer', text: incoming.text || '' }])
      }
    })
    connection.on('close', () => setConnected(false))
  }, [])

  useEffect(() => {
    const id = makeId()
    const peer = new Peer(id)
    peerRef.current = peer
    const timer = window.setTimeout(() => setPeerId(id), 0)
    peer.on('error', (error) => toast.error(`Կապի սխալ՝ ${error.type}`))
    peer.on('connection', (connection) => attachConnection(connection))
    return () => { window.clearTimeout(timer); peer.destroy() }
  }, [attachConnection])

  const connect = () => {
    if (!peerRef.current || !remoteId.trim()) return
    attachConnection(peerRef.current.connect(remoteId.trim()))
  }
  const send = () => {
    if (!message.trim() || !connectionRef.current?.open) return
    connectionRef.current.send({ type: 'text', text: message })
    setMessages((items) => [...items, { from: 'me', text: message }])
    setMessage('')
  }
  const sendFile = (file: File) => {
    if (!connectionRef.current?.open) return
    const reader = new FileReader()
    reader.onload = () => {
      const content = String(reader.result)
      connectionRef.current?.send({ type: 'file', name: file.name, content })
      setMessages((items) => [...items, { from: 'me', text: `Ֆայլ՝ ${file.name}`, file: content }])
    }
    reader.readAsDataURL(file)
  }
  const requestSave = () => {
    if (!connectionRef.current?.open) return
    connectionRef.current.send({ type: 'save-request' })
    setSaved(true)
    localStorage.setItem(`awe-chat-${remoteId}`, JSON.stringify(messages))
    toast.success('Պահպանման հարցումն ուղարկվեց։ Համաձայնությունը պետք է լինի փոխադարձ։')
  }
  const regenerate = () => {
    if (peerRef.current) peerRef.current.destroy()
    const peer = new Peer(makeId())
    peerRef.current = peer
    setPeerId(peer.id)
    setConnected(false)
    toast.success('Նոր ID ստեղծվեց։')
  }

  return <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 p-3 pb-20 md:p-8"><div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[20rem_1fr]"><Card className="h-fit p-5"><div className="flex items-center gap-2 text-xl font-bold"><Users className="text-violet-600" /> AWEp2p</div><p className="mt-2 text-sm text-slate-500">Ուղիղ կապ՝ առանց AWESchool սերվերի։ Տվյալները փոխանցվում են միայն զրուցակիցներին։</p><label className="mt-5 block text-sm font-medium">Քո ID</label><div className="mt-1 flex gap-2"><Input readOnly value={peerId} /><Button size="icon" variant="outline" onClick={() => navigator.clipboard.writeText(peerId)}><Copy className="h-4 w-4" /></Button></div><Button variant="outline" className="mt-2 w-full" onClick={regenerate}>Նոր ID ստեղծել</Button><label className="mt-5 block text-sm font-medium">Միանալ ID-ով</label><Input value={remoteId} onChange={(event) => setRemoteId(event.target.value)} placeholder="awe-p2p-xxxxxxxx" className="mt-1" /><Button onClick={connect} className="mt-2 w-full"><Link2 className="mr-2 h-4 w-4" /> Միանալ</Button><p className="mt-3 text-sm">{connected ? '🟢 Կապված է' : '⚪ Սպասում է կապի'}</p></Card><Card className="flex min-h-[32rem] flex-col p-4 md:p-6"><div className="border-b pb-3"><h1 className="text-2xl font-bold">Ուղիղ զրույց</h1><p className="text-sm text-slate-500">Կիսվիր նաև դասի հղումով կամ քննարկման թեմայով։</p></div><div className="flex-1 space-y-2 overflow-y-auto py-4">{messages.length === 0 && <p className="text-center text-sm text-slate-400">Միացիր ընկերոջը՝ զրույցը սկսելու համար։</p>}{messages.map((item, index) => <div key={`${item.text}-${index}`} className={`max-w-[85%] rounded-xl p-3 text-sm ${item.from === 'me' ? 'ml-auto bg-violet-100' : item.from === 'system' ? 'mx-auto bg-amber-50 text-amber-800' : 'bg-slate-100'}`}><p>{item.text}</p>{item.file && <a href={item.file} download={item.text.replace('Ֆայլ՝ ', '')} className="mt-1 block text-violet-700 underline">Ներբեռնել</a>}</div>)}</div><div className="border-t pt-3"><Textarea value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send() } }} placeholder="Գրիր հաղորդագրություն կամ lesson:math-1 հղում..." className="min-h-20" /><div className="mt-2 flex flex-wrap justify-end gap-2"><label className="inline-flex cursor-pointer items-center rounded-md border px-3 py-2 text-sm hover:bg-slate-50"><Upload className="mr-2 h-4 w-4" /> Ֆայլ<input type="file" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) sendFile(file) }} /></label><Button variant="outline" onClick={requestSave} disabled={!connected}><Save className="mr-2 h-4 w-4" /> {saved ? 'Հարցումն ուղարկված է' : 'Պահպանել'}</Button><Button onClick={send} disabled={!connected || !message.trim()}><Send className="mr-2 h-4 w-4" /> Ուղարկել</Button></div></div></Card></div></main>
}
