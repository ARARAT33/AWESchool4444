export interface ApiConfig {
  id: string
  kind: string
  name: string
  apiKey: string
  baseUrl: string
  models: string[]
}

export interface ApiGroup {
  id: string
  name: string
  memberApiIds: string[]
}

export type ModelSelection =
  | { kind: 'api'; apiId: string; model: string }
  | { kind: 'group'; groupId: string }

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: number
  modelName?: string
  error?: boolean
  pinned?: boolean
  replyTo?: string
}

export interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
  updatedAt: number
}
