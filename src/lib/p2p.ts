import { Peer } from 'peerjs'

type P2PStatus = 'idle' | 'connecting' | 'connected' | 'error'

export class P2PManager {
  peer: Peer | null = null
  conn: any = null
  status: P2PStatus = 'idle'
  onMessage: ((data: any) => void) | null = null
  onStatusChange: ((status: P2PStatus) => void) | null = null

  async createRoom(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer()
      this.peer.on('open', (id) => {
        this.status = 'connecting'
        this.onStatusChange?.('connecting')
        resolve(id)
      })
      this.peer.on('error', (err) => {
        this.status = 'error'
        this.onStatusChange?.('error')
        reject(err)
      })
      this.peer.on('connection', (conn) => {
        this.conn = conn
        this.setupConnection(conn)
      })
    })
  }

  async joinRoom(roomId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer()
      this.peer.on('open', () => {
        this.status = 'connecting'
        this.onStatusChange?.('connecting')
        const conn = this.peer!.connect(roomId)
        conn.on('open', () => {
          this.conn = conn
          this.setupConnection(conn)
          resolve()
        })
        conn.on('error', (err) => {
          this.status = 'error'
          this.onStatusChange?.('error')
          reject(err)
        })
      })
      this.peer.on('error', (err) => {
        this.status = 'error'
        this.onStatusChange?.('error')
        reject(err)
      })
    })
  }

  private setupConnection(conn: any) {
    conn.on('open', () => {
      this.status = 'connected'
      this.onStatusChange?.('connected')
    })
    conn.on('data', (data: any) => {
      this.onMessage?.(data)
    })
    conn.on('close', () => {
      this.status = 'idle'
      this.onStatusChange?.('idle')
    })
    conn.on('error', () => {
      this.status = 'error'
      this.onStatusChange?.('error')
    })
  }

  send(data: any) {
    if (this.conn && this.status === 'connected') {
      this.conn.send(data)
    }
  }

  destroy() {
    this.conn?.close()
    this.peer?.destroy()
    this.conn = null
    this.peer = null
    this.status = 'idle'
    this.onStatusChange?.('idle')
  }
}
