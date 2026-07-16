// src/lib/ai/use-conversations.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { ChatMessage, Conversation } from '@/lib/types'

interface ConversationsState {
  conversations: Conversation[]
  activeId: string | null
  hydrated: boolean

  createConversation: () => void
  deleteConversation: (id: string) => void
  setActiveId: (id: string | null) => void
  ensureActive: () => string
  setMessages: (convoId: string, updater: (prev: ChatMessage[]) => ChatMessage[]) => void
  updateConversationTitle: (convoId: string, title: string) => void
  active?: Conversation | undefined;
}

export const useConversations = create<ConversationsState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeId: null,
      hydrated: false,

      createConversation: () => {
        const newConvo: Conversation = {
          id: nanoid(),
          title: 'Նոր զրույց',
          messages: [],
          updatedAt: Date.now(),
        }
        set((state) => ({
          conversations: [newConvo, ...state.conversations],
          activeId: newConvo.id,
        }))
      },

      deleteConversation: (id) => {
        set((state) => {
          const newConversations = state.conversations.filter((c) => c.id !== id)
          let newActiveId = state.activeId
          if (newActiveId === id) {
            newActiveId = newConversations.length > 0 ? newConversations[0].id : null
          }
          return {
            conversations: newConversations,
            activeId: newActiveId,
          }
        })
      },

      setActiveId: (id) => set({ activeId: id }),

      ensureActive: () => {
        const { activeId, createConversation } = get()
        if (!activeId) {
          createConversation()
          return get().activeId!
        }
        return activeId
      },

      setMessages: (convoId, updater) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === convoId
              ? { ...c, messages: updater(c.messages), updatedAt: Date.now() }
              : c
          ),
        }))
      },

      updateConversationTitle: (convoId, title) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === convoId ? { ...c, title } : c
          ),
        }))
      },
      active: undefined,
    }),
    {
      name: 'ai-conversations-storage',
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true
      },
    }
  )
)

useConversations.subscribe((state) => {
  const activeConversation = state.conversations.find((c) => c.id === state.activeId);
  (state as any).active = activeConversation;
});