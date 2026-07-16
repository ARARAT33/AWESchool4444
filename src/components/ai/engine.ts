// src/lib/ai/engine.ts
import type { ApiConfig, ChatMessage } from '@/lib/types'
// @ts-ignore
import { ZAI } from 'z-ai-web-dev-sdk'

interface StreamOptions {
  signal?: AbortSignal
  onAttempt?: (step: { api: ApiConfig; model: string }, index: number, total: number) => void
  onFallback?: (report: { step: { api: ApiConfig; model: string }; ok: boolean; error?: any }) => void
  onDelta?: (delta: string) => void
}

export function buildTurns(systemPrompt: string, messages: ChatMessage[]) {
  const turns: { role: 'system' | 'user' | 'assistant'; content: string }[] = []
  if (systemPrompt) {
    turns.push({ role: 'system', content: systemPrompt })
  }
  for (const msg of messages) {
    turns.push({ role: msg.role, content: msg.content })
  }
  return turns
}

export async function streamWithFallback(
  steps: { api: ApiConfig; model: string }[],
  turns: { role: 'system' | 'user' | 'assistant'; content: string }[],
  options: StreamOptions = {}
): Promise<{ apiName: string; modelName: string }> {
  for (let i = 0; i < steps.length; i++) {
    const { api, model } = steps[i]
    options.onAttempt?.(steps[i], i, steps.length)

    try {
      // Initialize ZAI with the current API config
      // The ZAI SDK should handle different providers based on the 'kind' property
      const zai = new ZAI({
        apiKey: api.apiKey,
        baseUrl: api.baseUrl,
        model: model,
        provider: api.kind, // Pass the provider kind for ZAI to handle
      })

      const stream = zai.chat.completions.create({
        messages: turns,
        model: model,
        stream: true,
      })

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content || ''
        options.onDelta?.(delta)
      }

      return { apiName: api.name, modelName: model }
    } catch (error) {
      console.error(`API ${api.name} (${model}) failed:`, error)
      options.onFallback?.({ step: steps[i], ok: false, error })
      if (options.signal?.aborted) {
        throw new Error('Stream aborted')
      }
    }
  }

  throw new Error('All API attempts failed.')
}