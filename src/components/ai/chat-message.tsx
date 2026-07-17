// src/components/ai/chat-message.tsx
'use client'

import { useProgressStore } from '@/lib/store/progress'
import { Bot, User, Loader2, Copy, Check, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useState, useMemo } from 'react'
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

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Code copied')
  }

  return (
    <div className="relative group mt-2 mb-2">
      <div className="flex items-center justify-between bg-slate-800 text-slate-200 px-3 py-1.5 rounded-t-lg text-xs">
        <span className="flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5" />
          {language || 'code'}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Պատճենված' : 'Պատճենել'}
        </button>
      </div>
      <pre className="bg-slate-900 text-slate-100 p-3 rounded-b-lg overflow-x-auto text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function MessageContent({ content }: { content: string }) {
  const parts = useMemo(() => {
    const segments: { type: 'text' | 'code'; content: string; language?: string }[] = []
    const regex = /```(\w+)?\n?([\s\S]*?)```/g
    let lastIndex = 0
    let match

    while ((match = regex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        segments.push({
          type: 'text',
          content: content.slice(lastIndex, match.index)
        })
      }
      segments.push({
        type: 'code',
        language: match[1] || 'code',
        content: match[2].trim()
      })
      lastIndex = match.index + match[0].length
    }

    if (lastIndex < content.length) {
      segments.push({
        type: 'text',
        content: content.slice(lastIndex)
      })
    }

    return segments
  }, [content])

  return (
    <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words">
      {parts.map((part, i) => {
        if (part.type === 'code') {
          return <CodeBlock key={i} code={part.content} language={part.language} />
        }
        return <span key={i}>{part.content}</span>
      })}
    </div>
  )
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
        'group relative p-3 rounded-2xl max-w-[85%]',
        message.role === 'user'
          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-none'
          : 'bg-white border border-violet-100 text-gray-800 rounded-tl-none shadow-md',
        message.error && 'bg-red-100 border-red-300 text-red-800'
      )}>
        {message.role === 'assistant' ? (
          <MessageContent content={message.content} />
        ) : (
          <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </div>
        )}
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
