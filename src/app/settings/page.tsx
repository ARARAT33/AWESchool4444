'use client'

import { AiSettings } from '@/components/ai/ai-settings'
import { AppLayout } from '@/components/app-layout'
import { ExportImportDialog } from '@/components/file-export-import'
import { ACHIEVEMENT_LIST, useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Download } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [exportOpen, setExportOpen] = useState(false)
  const progress = useProgressStore()
  const achievements = ACHIEVEMENT_LIST.filter((a) => progress.achievements.includes(a.id))

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl space-y-6 p-4">
        <h1 className="text-2xl font-bold">Կարգավորումներ</h1>

        <Card className="p-4">
          <h2 className="mb-3 font-semibold">Առաջընթաց և նվաճումներ</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {ACHIEVEMENT_LIST.map((a) => {
              const got = progress.achievements.includes(a.id)
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-3 rounded-lg border p-3 ${got ? 'border-primary bg-primary/5' : 'opacity-50'}`}
                >
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <p className="font-medium">Տվյալների պահուստ</p>
            <p className="text-xs text-muted-foreground">Արտահանիր կամ վերականգնիր բոլոր տվյալները</p>
          </div>
          <Button variant="outline" onClick={() => setExportOpen(true)} className="gap-2">
            <Download className="h-4 w-4" /> Տվյալներ
          </Button>
        </div>

        <AiSettings />

        <ExportImportDialog open={exportOpen} onOpenChange={setExportOpen} />
      </div>
    </AppLayout>
  )
}
