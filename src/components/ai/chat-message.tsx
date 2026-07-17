// src/components/ai/chat-message.tsx
'use client'

import { useProgressStore } from '@/lib/store/progress'
import { Bot, User, Loader2, Copy, Check, Code2, Trash2, Edit3, Reply, Pin, Languages } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useState, useMemo } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

interface ChatMessageProps {
  message: {
    id: string
    role: 'user' | 'assistant'
    content: string
    modelName?: string
    error?: boolean
    pinned?: boolean
    replyTo?: string
  }
  streaming?: boolean
  onDelete?: (id: string) => void
  onEdit?: (id: string, content: string) => void
  onReply?: (id: string) => void
  onPin?: (id: string) => void
  onTranslate?: (id: string) => void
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

export function ChatMessageBubble({ message, streaming, onDelete, onEdit, onReply, onPin, onTranslate }: ChatMessageProps) {
  const { avatar } = useProgressStore()
  const [copied, setCopied] = useState(false)
  const [showActions, setShowActions] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(message.content)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Պատճենված է')
  }

  const handleSaveEdit = () => {
    if (onEdit) {
      onEdit(message.id, editContent)
      setIsEditing(false)
      toast.success('Խմբագրվեց')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn('flex gap-3 group', message.role === 'user' ? 'justify-end' : 'justify-start')}
    >
      <div className={cn(
        'w-9 h-9 rounded-full flex items-center justify-center text-xl shadow-sm shrink-0',
        message.role === 'user' ? 'bg-blue-100' : 'bg-violet-100'
      )}>
        {message.role === 'user' ? (avatar || '👤') : <Bot className="w-5 h-5 text-violet-600" />}
      </div>
      <div className={cn(
        'relative p-3 rounded-2xl max-w-[85%]',
        message.role === 'user'
          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-none'
          : 'bg-white border border-violet-100 text-gray-800 rounded-tl-none shadow-md',
        message.error && 'bg-red-100 border-red-300 text-red-800',
        message.pinned && 'ring-2 ring-yellow-400'
      )}>
        {message.replyTo && (
          <div className="text-xs opacity-70 mb-1 border-l-2 border-current pl-2">
            Պատասխան
          </div>
        )}
        {isEditing ? (
          <div className="space-y-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full p-2 rounded border text-sm"
              rows={3}
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSaveEdit}>Պահպանել</Button>
              <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>Չեղարկել</Button>
            </div>
          </div>
        ) : (
          <>
            {message.role === 'assistant' ? (
              <MessageContent content={message.content} />
            ) : (
              <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words">
                {message.content}
              </div>
            )}
            {streaming && <Loader2 className="inline-block ml-2 h-4 w-4 animate-spin" />}
            {message.modelName && <p className="text-xs text-gray-500 mt-1">({message.modelName})</p>}
          </>
        )}
        
        {!streaming && !isEditing && (
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className={cn(
                "p-1 rounded-md hover:bg-black/5 transition-colors",
                message.role === 'assistant' ? "text-gray-400" : "text-white/70"
              )}
              title="Պատճենել"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </button>
            {message.role === 'user' && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 rounded-md hover:bg-black/5 text-white/70 transition-colors"
                title="Խմբագրել"
              >
                <Edit3 className="h-3 w-3" />
              </button>
            )}
            <button
              onClick={() => onReply?.(message.id)}
              className="p-1 rounded-md hover:bg-black/5 text-white/70 transition-colors"
              title="Պատասխանել"
            >
              <Reply className="h-3 w-3" />
            </button>
            <button
              onClick={() => onPin?.(message.id)}
              className={cn(
                "p-1 rounded-md hover:bg-black/5 transition-colors",
                message.pinned ? "text-yellow-500" : "text-white/70"
              )}
              title="Պին անել"
            >
              <Pin className="h-3 w-3" />
            </button>
            <button
              onClick={() => onTranslate?.(message.id)}
              className="p-1 rounded-md hover:bg-black/5 text-white/70 transition-colors"
              title="Թարգմանել"
            >
              <Languages className="h-3 w-3" />
            </button>
            <button
              onClick={() => onDelete?.(message.id)}
              className="p-1 rounded-md hover:bg-black/5 text-red-400 transition-colors"
              title="Ջնջել"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
