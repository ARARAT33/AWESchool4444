'use client'

import { ChatInterface } from '@/components/ai/chat-interface'
import { useConversations } from '@/lib/ai/use-conversations'
import { AppLayout } from '@/components/app-layout'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

function ChatPageInner() {
  const { createConversation } = useConversations()
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <h1 className="text-lg font-bold">AI զրույց</h1>
        <Button size="sm" onClick={() => createConversation()} className="gap-2">
          <Plus className="h-4 w-4" /> Նոր
        </Button>
      </header>
      <div className="min-h-0 flex-1">
        <ChatInterface />
      </div>
    </div>
  )
}

export default function ChatPage() {
  return (
    <AppLayout>
      <ChatPageInner />
    </AppLayout>
  )
}
