// src/components/ai/chat-message.tsx
'use client'

import { useProgressStore } from '@/lib/store/progress'
import { Bot, User, Loader2, Copy, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { toast } from 'sonner'

interface ChatMessageProps {
  message: {
    id: string
    role: 'user' | 'assistant'
    content: string
    modelName?: string
    error?: boolean
  }
  streaming?: boolean
}

export function ChatMessageBubble({ message, streaming }: ChatMessageProps) {
  const { avatar } = useProgressStore()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn('flex gap-3', message.role === 'user' ? 'justify-end' : 'justify-start')}
    >
      <div className={cn(
        'w-9 h-9 rounded-full flex items-center justify-center text-xl shadow-sm shrink-0',
        message.role === 'user' ? 'bg-blue-100' : 'bg-violet-100'
      )}>
        {message.role === 'user' ? (avatar || '👤') : <Bot className="w-5 h-5 text-violet-600" />}
      </div>
      <div className={cn(
        'group relative p-3 rounded-2xl text-sm md:text-base leading-relaxed max-w-[85%]',
        message.role === 'user'
          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-none'
          : 'bg-white border border-violet-100 text-gray-800 rounded-tl-none shadow-md',
        message.error && 'bg-red-100 border-red-300 text-red-800'
      )}>
        {message.content}
        {streaming && <Loader2 className="inline-block ml-2 h-4 w-4 animate-spin" />}
        {message.modelName && <p className="text-xs text-gray-500 mt-1">({message.modelName})</p>}
        
        {!streaming && message.content && (
          <button
            onClick={handleCopy}
            className={cn(
              "absolute top-2 right-2 p-1 rounded-md bg-white/10 hover:bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity",
              message.role === 'assistant' ? "text-gray-400" : "text-white/70"
            )}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          </button>
        )}
      </div>
    </motion.div>
  )
}