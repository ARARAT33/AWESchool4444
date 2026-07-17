'use client'

import dynamic from 'next/dynamic'
import { AppLayout } from '@/components/app-layout'

const CodeIDE = dynamic(() => import('@/components/ai/code-editor').then((m) => m.CodeIDE), {
  ssr: false,
  loading: () => <div className="p-8 text-center text-muted-foreground">IDE բեռնվում է...</div>,
})

export default function IdePage() {
  return (
    <AppLayout>
      <div className="h-full p-3">
        <CodeIDE />
      </div>
    </AppLayout>
  )
}
