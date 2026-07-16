'use client'

import { ChatInterface } from './chat-interface'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '@/hooks/use-translation'

export function AIChat({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 p-3 border-b border-border">
        <Button variant="ghost" onClick={onBack} className="gap-2 hover:bg-violet-100/50">
          <ArrowLeft className="w-4 h-4" /> {t('back')}
        </Button>
      </div>
      <ChatInterface />
    </div>
  )
}