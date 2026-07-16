'use client'

import { useEffect, useState } from 'react'
import { nanoid } from 'nanoid'
import { Conversation, ChatMessage } from '@/lib/types'
function savedConversations() {
  if (typeof window === 'undefined') return {}
  try { return JSON.parse(localStorage.getItem('aweschool-conversations') || '{}') as Partial<{ items: Conversation[]; activeId: string }> } catch { return {} }
}
export function useConversations() {
  const saved = savedConversations()
  const [conversations, setConversations] = useState<Conversation[]>(() => saved.items || [])
  const [activeId, setActiveId] = useState(() => saved.activeId || '')
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => { const timer = window.setTimeout(() => setHydrated(true), 0); return () => window.clearTimeout(timer) }, [])
  useEffect(() => { if (hydrated) localStorage.setItem('aweschool-conversations', JSON.stringify({ items: conversations, activeId })) }, [conversations, activeId, hydrated])
  const active = conversations.find((item) => item.id === activeId)
  const createConversation = () => { const item = { id: nanoid(), title: 'Նոր զրույց', messages: [], updatedAt: Date.now() }; setConversations((items) => [item, ...items]); setActiveId(item.id); return item.id }
  const ensureActive = () => activeId || createConversation()
  const setMessages = (id: string, update: ChatMessage[] | ((items: ChatMessage[]) => ChatMessage[])) => setConversations((items) => items.map((item) => item.id === id ? { ...item, messages: typeof update === 'function' ? update(item.messages) : update, title: item.messages.length === 0 && typeof update === 'function' ? 'Զրույց' : item.title, updatedAt: Date.now() } : item))
  const deleteConversation = (id: string) => { setConversations((items) => items.filter((item) => item.id !== id)); if (activeId === id) setActiveId('') }
  return { conversations, active, activeId, hydrated, setActiveId, ensureActive, createConversation, deleteConversation, setMessages }
}
