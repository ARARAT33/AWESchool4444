export type ProviderKind = 'openai' | 'anthropic' | 'google' | 'compatible'
export type ApiConfig = { id: string; name: string; provider: ProviderKind; apiKey: string; baseUrl: string; models: string[] }
export type ApiGroup = { id: string; name: string; memberApiIds: string[] }
export type ModelSelection = { kind: 'api'; apiId: string; model: string } | { kind: 'group'; groupId: string }
export type ChatMessage = { id: string; role: 'user' | 'assistant' | 'system'; content: string; createdAt: number; modelName?: string; error?: boolean }
export type Conversation = { id: string; title: string; messages: ChatMessage[]; updatedAt: number }
