// src/components/ai/chat-interface.tsx
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { nanoid } from 'nanoid'
import { toast } from 'sonner'
import {
  SendHorizontal,
  Square,
  Plus,
  Trash2,
  MessageSquare,
  PanelLeft,
  Sparkles,
  Bot
} from 'lucide-react'
import { useAiConfig } from '@/lib/ai/use-ai-config'
import { useConversations } from '@/lib/ai/use-conversations'
import { streamWithFallback, buildTurns } from '@/lib/ai/engine'
import type { ChatMessage } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { ModelSelector } from './model-selector'
import { ChatMessageBubble } from './chat-message'
import { useTranslation } from '@/hooks/use-translation'
import { useProgressStore } from '@/lib/store/progress'

export function ChatInterface() {
  const { t } = useTranslation()
  const { userName, totalPoints, streak, completedLessons } = useProgressStore()
  const {
    apis,
    groups,
    selection,
    systemPrompt,
    currentSteps,
    selectionLabel,
    setSelection,
    hydrated: aiHydrated,
  } = useAiConfig()
  const {
    conversations,
    active,
    activeId,
    hydrated: convoHydrated,
    setActiveId,
    ensureActive,
    createConversation,
    deleteConversation,
    setMessages,
  } = useConversations()

  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  
  // Պահում ենք վերջին ստեղծված assistant-ի ID-ն streaming-ի համար
  const [streamingId, setStreamingId] = useState<string | null>(null)
  
  const abortRef = useRef<AbortController | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [translateLang, setTranslateLang] = useState('en')
  const [memoryLimit, setMemoryLimit] = useState<number>(50)

  const messages = active?.messages ?? []
  
  const messagesRef = useRef<ChatMessage[]>([])
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  const studentInfoRef = useRef({ userName, totalPoints, streak, completedLessons })
  useEffect(() => {
    studentInfoRef.current = { userName, totalPoints, streak, completedLessons }
  }, [userName, totalPoints, streak, completedLessons])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, status])

  const deleteMessage = useCallback((id: string) => {
    if (!activeId) return
    setMessages(activeId, (prev) => prev.filter((m) => m.id !== id))
    toast.success('Հաղորդագրությունը ջնջվեց')
  }, [activeId, setMessages])

  const editMessage = useCallback((id: string, content: string) => {
    if (!activeId) return
    setMessages(activeId, (prev) => prev.map((m) => m.id === id ? { ...m, content } : m))
  }, [activeId, setMessages])

  const replyToMessage = useCallback((id: string) => {
    setReplyingTo(id)
    const msg = messages.find((m) => m.id === id)
    if (msg) {
      setInput(`[Պատասխան] ${msg.content.slice(0, 50)}...\n`)
    }
  }, [messages])

  const pinMessage = useCallback((id: string) => {
    if (!activeId) return
    setMessages(activeId, (prev) => prev.map((m) => m.id === id ? { ...m, pinned: !m.pinned } : m))
    toast.success('Հաղորդագրությունը պին անվեց')
  }, [activeId, setMessages])

  const translateMessage = useCallback(async (id: string) => {
    if (!activeId) return
    const msg = messages.find((m) => m.id === id)
    if (!msg) return
    
    toast.info('Թարգմանվում է...')
    try {
      const turns = buildTurns(systemPrompt, [
        { id: nanoid(), role: 'user' as const, content: `Translate the following text to ${translateLang === 'en' ? 'English' : translateLang === 'ru' ? 'Russian' : ' Armenian'}:\n\n${msg.content}`, createdAt: Date.now() }
      ])
      const result = await streamWithFallback(currentSteps, turns, {
        onDelta: (delta) => {
          setMessages(activeId, (prev) => prev.map((m) => m.id === id ? { ...m, content: m.content + delta } : m))
        },
      })
      toast.success('Թարգմանվել է')
    } catch {
      toast.error('Թարգմանումը ձախողվեց')
    }
  }, [activeId, messages, systemPrompt, currentSteps, translateLang, setMessages])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, status])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || busy) return

    if (currentSteps.length === 0) {
      toast.error(t('ai.error.no_model_selected'))
      return
    }

    const convoId = ensureActive()
    const userMsg: ChatMessage = {
      id: nanoid(),
      role: 'user',
      content: text,
      createdAt: Date.now(),
    }
    const assistantId = nanoid()
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
    }

    setInput('')
    setBusy(true)
    setStreamingId(assistantId)
    setMessages(convoId, (prev) => [...prev, userMsg, assistantMsg])

    const completedCount = Object.keys(completedLessons).length
    const personalizedPrompt = `${systemPrompt}\n\nՏեղեկություն ուսանողի մասին.
    - Անուն: ${userName}
    - Հավաքած միավորներ: ${totalPoints}
    - Streak: ${streak} օր
    - Ավարտված դասեր: ${completedCount}`

    const history = messagesRef.current.slice(-memoryLimit)
    const turns = buildTurns(personalizedPrompt, [...history, userMsg])
    const controller = new AbortController()
    abortRef.current = controller

    try {
      const result = await streamWithFallback(currentSteps, turns, {
        signal: controller.signal,
        onAttempt: (step, i, total) => {
          if (total > 1) setStatus(t('ai.status.attempting', { apiName: step.api.name, model: step.model, current: i + 1, total }))
          else setStatus(null)
        },
        onFallback: (report) => {
          if (!report.ok) {
            setStatus(t('ai.status.fallback', { apiName: report.step.api.name }))
          }
        },
        onDelta: (delta) => {
          setMessages(convoId, (prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: m.content + delta } : m)),
          )
        },
      })

      setMessages(convoId, (prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, modelName: `${result.apiName} · ${result.modelName}` } : m,
        ),
      )
    } catch (err: any) {
      if (err?.name === 'AbortError' || controller.signal.aborted) {
        setMessages(convoId, (prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: m.content || t('ai.error.aborted'), error: !m.content }
              : m,
          ),
        )
      } else {
        setMessages(convoId, (prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: t('ai.error.generic', { message: err?.message ?? 'անհայտ սխալ' }),
                  error: true,
                }
              : m,
          ),
        )
      }
    } finally {
      setBusy(false)
      setStreamingId(null)
      setStatus(null)
      abortRef.current = null
    }
    // Այժմ կախվածությունները մաքուր են, և send-ը անտեղի չի վերաստեղծվի
  }, [input, busy, currentSteps, ensureActive, systemPrompt, setMessages, t])

  function stop() {
    abortRef.current?.abort()
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      void send()
    }
  }

  const hydrated = aiHydrated && convoHydrated

  const HistoryPanel = (
    <div className="flex h-full flex-col gap-2 p-3">
      <Button
        onClick={() => createConversation()}
        className="w-full justify-start gap-2"
        variant="secondary"
      >
        <Plus className="h-4 w-4" /> {t('ai.new_chat')}
      </Button>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-1 pr-2">
          {conversations.length === 0 && (
            <p className="px-2 py-4 text-center text-sm text-muted-foreground">
              {t('ai.no_chats')}
            </p>
          )}
          {conversations.map((c) => (
            <div
              key={c.id}
              className={cn(
                'group flex items-center gap-2 rounded-lg px-2 py-2 text-sm',
                c.id === activeId ? 'bg-accent text-accent-foreground' : 'hover:bg-muted',
              )}
            >
              <button
                onClick={() => setActiveId(c.id)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
                <span className="truncate">{c.title}</span>
              </button>
              <button
                onClick={() => deleteConversation(c.id)}
                className="shrink-0 text-muted-foreground opacity-0 transition hover:text-destructive group-hover:opacity-100"
                aria-label={t('ai.delete_chat')}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )

  return (
    <div className="flex h-full min-h-0 w-full">
      {/* Desktop history sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border md:block">
        {HistoryPanel}
      </aside>

      <div className="flex min-h-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex items-center gap-2 border-b border-border p-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label={t('ai.chats')}>
                <PanelLeft className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <SheetTitle className="sr-only">{t('ai.chats')}</SheetTitle>
              {HistoryPanel}
            </SheetContent>
          </Sheet>

          <ModelSelector
            apis={apis}
            groups={groups}
            selection={selection}
            label={selectionLabel}
            onSelect={setSelection}
          />
          <select
            value={memoryLimit}
            onChange={(e) => setMemoryLimit(Number(e.target.value))}
            className="text-xs border rounded px-2 py-1 bg-background"
            title="Հիշողության սահմանափակում"
          >
            <option value={10}>Հիշողություն: 10</option>
            <option value={50}>Հիշողություն: 50</option>
            <option value={100}>Հիշողություն: 100</option>
            <option value={9999}>Ամենատես</option>
          </select>
          <div className="ml-auto" />
        </header>

        {/* Messages */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4">
            {!hydrated ? (
              <p className="py-10 text-center text-muted-foreground">{t('ai.loading')}</p>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h2 className="text-xl font-semibold text-balance">{t('ai.welcome_title', { userName })}</h2>
                <p className="max-w-md text-sm text-muted-foreground text-pretty">
                  {t('ai.welcome_message')}
                </p>
              </div>
            ) : (
              messages.map((m) => (
                <ChatMessageBubble
                  key={m.id}
                  message={m}
                  streaming={busy && m.role === 'assistant' && m.id === streamingId}
                  onDelete={deleteMessage}
                  onEdit={editMessage}
                  onReply={replyToMessage}
                  onPin={pinMessage}
                  onTranslate={translateMessage}
                />
              ))
            )}
            {status && (
              <p className="text-center text-xs text-muted-foreground">{status}</p>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Composer */}
        <div className="border-t border-border p-3">
          <div className="mx-auto flex w-full max-w-3xl items-end gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t('ai.input_placeholder')}
              rows={1}
              className="max-h-40 min-h-[44px] flex-1 resize-none"
            />
            {busy ? (
              <Button onClick={stop} variant="secondary" size="icon" aria-label={t('ai.stop')}>
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={() => void send()}
                size="icon"
                disabled={!input.trim()}
                aria-label={t('ai.send')}
              >
                <SendHorizontal className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}