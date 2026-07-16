import { ApiConfig, ChatMessage } from '@/lib/types'
export type Step = { api: ApiConfig; model: string }
export const buildTurns = (systemPrompt: string, messages: ChatMessage[]) => [{ role: 'system', content: systemPrompt }, ...messages.map((message) => ({ role: message.role, content: message.content }))]
export async function streamWithFallback(steps: Step[], turns: { role: string; content: string }[], options: { signal: AbortSignal; onAttempt: (step: Step, index: number, total: number) => void; onFallback: (report: { ok: boolean; step: Step }) => void; onDelta: (delta: string) => void }) {
  let lastError: Error | undefined
  for (const [index, step] of steps.entries()) {
    options.onAttempt(step, index, steps.length)
    try {
      const response = await fetch(`${step.api.baseUrl.replace(/\/$/, '')}/chat/completions`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${step.api.apiKey}` }, body: JSON.stringify({ model: step.model, messages: turns, stream: true }), signal: options.signal })
      if (!response.ok || !response.body) throw new Error(`API error ${response.status}`)
      const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = ''
      while (true) { const part = await reader.read(); if (part.done) break; buffer += decoder.decode(part.value, { stream: true }); for (const line of buffer.split('\n')) { if (!line.startsWith('data: ') || line.includes('[DONE]')) continue; try { const delta = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content; if (delta) options.onDelta(delta) } catch {} } buffer = buffer.slice(buffer.lastIndexOf('\n') + 1) }
      options.onFallback({ ok: true, step }); return { apiName: step.api.name, modelName: step.model }
    } catch (error) { if ((error as Error).name === 'AbortError') throw error; lastError = error as Error; options.onFallback({ ok: false, step }) }
  }
  throw lastError || new Error('Չհաջողվեց կապվել API-ի հետ։')
}
