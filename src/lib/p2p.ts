import { Peer } from 'peerjs'
import { encryptData, decryptData, generateId } from './crypto'

export type P2PStatus = 'idle' | 'connecting' | 'connected' | 'error' | 'in-call'
export type P2PMessageType = 'text' | 'file' | 'call-offer' | 'call-answer' | 'call-end' | 'typing' | 'screen-share' | 'ice-candidate'

export interface P2PMessage {
  id: string
  type: P2PMessageType
  payload: any
  senderId: string
  timestamp: number
  encrypted?: boolean
  iv?: string
}

export interface TelegramUser {
  id: number
  first_name?: string
  last_name?: string
  username?: string
  photo_url?: string
}

export function getTelegramUser(): TelegramUser | null {
  try {
    const w = window as any
    if (w.Telegram?.WebApp?.initDataUnsafe?.user) {
      return w.Telegram.WebApp.initDataUnsafe.user as TelegramUser
    }
  } catch {}
  return null
}

export function telegramReady(): boolean {
  try {
    const w = window as any
    return !!w.Telegram?.WebApp
  } catch {
    return false
  }
}

export function initTelegram() {
  try {
    const w = window as any
    if (w.Telegram?.WebApp) {
      w.Telegram.WebApp.ready()
      w.Telegram.WebApp.expand?.()
      w.Telegram.WebApp.setHeaderColor?.('#229ED9')
      w.Telegram.WebApp.setBackgroundColor?.('#0d1117')
    }
  } catch {}
}

/**
 * Secure room code derived from a Telegram user id (or random fallback).
 * Returns a stable, shareable code like "awp-XXXX-XXXX".
 */
export function generateSecureRoomCode(telegramId?: number): string {
  const seed = telegramId ? String(telegramId) : generateId('', 12)
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789'
  let code = ''
  let h = hash
  for (let i = 0; i < 8; i++) {
    h = (h * 1103515245 + 12345) >>> 0
    code += chars[h % chars.length]
  }
  return `awp-${code.slice(0, 4)}-${code.slice(4, 8)}`
}

export function telegramShareUrl(roomCode: string): string {
  const url = `https://aweschool.app/?room=${encodeURIComponent(roomCode)}`
  const text = 'AWESchool - join my P2P room.'
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
}

export function parseRoomFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search)
    return params.get('room')
  } catch {
    return null
  }
}

export async function encryptMessage(plain: string, password: string): Promise<string> {
  return encryptData(plain, password)
}

export async function decryptMessage(cipher: string, password: string): Promise<string> {
  return decryptData(cipher, password)
}

export interface P2PConnection {
  id: string
  peer: Peer
  conn: any
  isInitiator: boolean
  isGroup: boolean
  call?: any
  screenCall?: any
}

const P2P_HISTORY_KEY = 'p2p-message-history'
const P2P_SESSION_KEY = 'p2p-active-session'

export function getP2PMessageHistory(roomId: string): P2PMessage[] {
  try {
    const all = JSON.parse(localStorage.getItem(P2P_HISTORY_KEY) || '{}')
    return all[roomId] || []
  } catch {
    return []
  }
}

export function saveP2PMessage(roomId: string, message: P2PMessage) {
  try {
    const all = JSON.parse(localStorage.getItem(P2P_HISTORY_KEY) || '{}')
    if (!all[roomId]) all[roomId] = []
    all[roomId].push(message)
    if (all[roomId].length > 500) {
      all[roomId] = all[roomId].slice(-500)
    }
    localStorage.setItem(P2P_HISTORY_KEY, JSON.stringify(all))
  } catch {}
}

export function clearP2PHistory(roomId: string) {
  try {
    const all = JSON.parse(localStorage.getItem(P2P_HISTORY_KEY) || '{}')
    delete all[roomId]
    localStorage.setItem(P2P_HISTORY_KEY, JSON.stringify(all))
  } catch {}
}

export function getActiveP2PSession(): { type: 'group' | 'chat'; id: string } | null {
  try {
    const saved = localStorage.getItem(P2P_SESSION_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function setActiveP2PSession(session: { type: 'group' | 'chat'; id: string } | null) {
  if (session) {
    localStorage.setItem(P2P_SESSION_KEY, JSON.stringify(session))
  } else {
    localStorage.removeItem(P2P_SESSION_KEY)
  }
}

export class P2PManager {
  peer: Peer | null = null
  connections: Map<string, P2PConnection> = new Map()
  status: P2PStatus = 'idle'
  localId: string | null = null
  localStream: MediaStream | null = null
  screenStream: MediaStream | null = null
  onMessage: ((msg: P2PMessage, fromId: string) => void) | null = null
  onStatusChange: ((status: P2PStatus) => void) | null = null
  onConnectionChange: ((connections: string[]) => void) | null = null
  onCallReceived: ((call: any, fromId: string) => void) | null = null
  onScreenShareReceived: ((call: any, fromId: string) => void) | null = null
  onRemoteStream: ((stream: MediaStream, fromId: string) => void) | null = null
  onRemoteScreenStream: ((stream: MediaStream, fromId: string) => void) | null = null

  private generateGroupId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    let id = 'ap2p-gp-'
    for (let i = 0; i < 8; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return id
  }

  private generateChatId(): string {
    const tg = getTelegramUser()
    return generateSecureRoomCode(tg?.id)
  }

  async createGroup(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer()
      this.localId = this.generateGroupId()
      const tg = getTelegramUser()
      if (tg) this.localId = generateSecureRoomCode(tg.id) + '-gp'

      this.peer.on('open', () => {
        this.status = 'connecting'
        this.onStatusChange?.('connecting')
        resolve(this.localId!)
      })

      this.peer.on('connection', (conn) => {
        this.setupConnection(conn, conn.peer, true)
      })

      this.peer.on('call', (call) => {
        this.onCallReceived?.(call, call.peer)
      })

      this.peer.on('error', (err) => {
        this.status = 'error'
        this.onStatusChange?.('error')
        reject(err)
      })
    })
  }

  async createChat(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer()
      this.localId = this.generateChatId()

      this.peer.on('open', () => {
        this.status = 'connecting'
        this.onStatusChange?.('connecting')
        resolve(this.localId!)
      })

      this.peer.on('connection', (conn) => {
        this.setupConnection(conn, conn.peer, true)
      })

      this.peer.on('call', (call) => {
        this.onCallReceived?.(call, call.peer)
      })

      this.peer.on('error', (err) => {
        this.status = 'error'
        this.onStatusChange?.('error')
        reject(err)
      })
    })
  }

  async joinRoom(roomId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer()
      this.localId = this.generateChatId()

      this.peer.on('open', () => {
        this.status = 'connecting'
        this.onStatusChange?.('connecting')
        const conn = this.peer!.connect(roomId, { reliable: true })
        this.setupConnection(conn, roomId, false)
        conn.on('open', () => {
          resolve()
        })
      })

      this.peer.on('error', (err) => {
        this.status = 'error'
        this.onStatusChange?.('error')
        reject(err)
      })
    })
  }

  private setupConnection(conn: any, remoteId: string, isInitiator: boolean) {
    conn.on('open', () => {
      this.status = 'connected'
      this.onStatusChange?.('connected')
      this.connections.set(remoteId, {
        id: remoteId,
        peer: this.peer!,
        conn,
        isInitiator,
        isGroup: remoteId.startsWith('ap2p-gp-'),
      })
      this.onConnectionChange?.(Array.from(this.connections.keys()))
    })

    conn.on('data', (data: any) => {
      if (this.onMessage) {
        this.onMessage(data, remoteId)
      }
    })

    conn.on('close', () => {
      this.connections.delete(remoteId)
      this.onConnectionChange?.(Array.from(this.connections.keys()))
      if (this.connections.size === 0) {
        this.status = 'idle'
        this.onStatusChange?.('idle')
      }
    })

    conn.on('error', () => {
      this.connections.delete(remoteId)
      this.onConnectionChange?.(Array.from(this.connections.keys()))
    })
  }

  async startCall(remoteId: string, audio: boolean = true, video: boolean = false): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio,
        video
      })
      this.localStream = stream

      const connection = this.connections.get(remoteId)
      if (connection && this.peer) {
        const call = this.peer.call(remoteId, stream)
        if (call) {
          call.on('stream', (remoteStream: MediaStream) => {
            this.onRemoteStream?.(remoteStream, remoteId)
          })
          call.on('close', () => {
            this.localStream = null
          })
          connection.call = call
          this.status = 'in-call'
          this.onStatusChange?.('in-call')
          return true
        }
      }
    } catch (err) {
      console.error('Failed to start call:', err)
    }
    return false
  }

  async startScreenShare(remoteId: string): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true
      })
      this.screenStream = stream

      const connection = this.connections.get(remoteId)
      if (connection && this.peer) {
        const call = this.peer.call(remoteId, stream)
        if (call) {
          call.on('stream', (remoteStream: MediaStream) => {
            this.onRemoteScreenStream?.(remoteStream, remoteId)
          })
          call.on('close', () => {
            this.screenStream = null
          })
          connection.screenCall = call
          return true
        }
      }
    } catch (err) {
      console.error('Failed to start screen share:', err)
    }
    return false
  }

  answerCall(call: any, audio: boolean = true, video: boolean = false): Promise<MediaStream> {
    return new Promise((resolve, reject) => {
      navigator.mediaDevices.getUserMedia({ audio, video }).then((stream) => {
        this.localStream = stream
        call.answer(stream)
        call.on('stream', (remoteStream: MediaStream) => {
          this.onRemoteStream?.(remoteStream, call.peer)
          resolve(remoteStream)
        })
        call.on('close', () => {
          this.localStream = null
        })
        this.status = 'in-call'
        this.onStatusChange?.('in-call')
      }).catch(reject)
    })
  }

  endCall(remoteId: string) {
    const connection = this.connections.get(remoteId)
    if (connection) {
      if (connection.call) {
        connection.call.close()
        connection.call = undefined
      }
      if (connection.screenCall) {
        connection.screenCall.close()
        connection.screenCall = undefined
      }
    }
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop())
      this.localStream = null
    }
    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop())
      this.screenStream = null
    }
    this.status = 'connected'
    this.onStatusChange?.('connected')
  }

  endAllCalls() {
    this.connections.forEach((conn, id) => {
      this.endCall(id)
    })
  }

  send(toId: string, message: P2PMessage) {
    const connection = this.connections.get(toId)
    if (connection && connection.conn.open) {
      connection.conn.send(message)
      return true
    }
    return false
  }

  broadcast(message: P2PMessage, excludeId?: string) {
    let sent = 0
    this.connections.forEach((conn, id) => {
      if (id !== excludeId) {
        if (this.send(id, message)) sent++
      }
    })
    return sent
  }

  getConnections(): string[] {
    return Array.from(this.connections.keys())
  }

  isConnected(toId: string): boolean {
    const conn = this.connections.get(toId)
    return conn?.conn.open ?? false
  }

  destroy() {
    this.endAllCalls()
    this.connections.forEach((conn) => {
      try { conn.conn.close() } catch {}
    })
    this.connections.clear()
    this.peer?.destroy()
    this.peer = null
    this.localId = null
    this.status = 'idle'
    this.onStatusChange?.('idle')
    this.onConnectionChange?.([])
  }
}
