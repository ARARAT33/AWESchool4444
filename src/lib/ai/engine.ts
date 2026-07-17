import type { ApiConfig, ChatMessage } from '@/lib/types'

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

async function* streamResponse(response: Response): AsyncGenerator<string, void, unknown> {
  const reader = response.body?.getReader()
  if (!reader) return
  const decoder = new TextDecoder()
  let buffer = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''
      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || !trimmed.startsWith('data:')) continue
        const data = trimmed.slice(5).trim()
        if (data === '[DONE]') return
        try {
          const parsed = JSON.parse(data)
          const delta = parsed.choices?.[0]?.delta?.content || ''
          if (delta) yield delta
        } catch {
          // skip invalid JSON
        }
      }
    }
  } finally {
    reader.releaseLock()
  }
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
      const response = await fetch(`${api.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${api.apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: turns,
          stream: true,
        }),
        signal: options.signal,
      })

      if (!response.ok) {
        const errText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errText}`)
      }

      for await (const delta of streamResponse(response)) {
        options.onDelta?.(delta)
      }

      return { apiName: api.name, modelName: model }
    } catch (error: any) {
      console.error(`API ${api.name} (${model}) failed:`, error)
      options.onFallback?.({ step: steps[i], ok: false, error })
      if (options.signal?.aborted) {
        throw new Error('Stream aborted')
      }
    }
  }

  throw new Error('All API attempts failed.')
}
