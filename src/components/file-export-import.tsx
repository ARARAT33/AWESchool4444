'use client'

import { useRef, useState } from 'react'
import {
  Download, Upload, Share2, FileJson, Users, Check, Loader2, Send,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { useProgressStore } from '@/lib/store/progress'
import { toast } from 'sonner'

interface ExportImportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface BackupData {
  version: string
  exportedAt: number
  conversations: any
  aiConfig: any
  progress: any
  customLessons?: any
}

export function ExportImportDialog({ open, onOpenChange }: ExportImportDialogProps) {
  const progress = useProgressStore()
  const [progressVal, setProgressVal] = useState(0)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const collectData = (): BackupData => {
    const conversations = JSON.parse(localStorage.getItem('ai-conversations-storage') || '{}')
    const aiConfig = JSON.parse(localStorage.getItem('ai-config-storage') || '{}')
    const prog = JSON.parse(localStorage.getItem('aweschool-progress') || '{}')
    return {
      version: '2.0',
      exportedAt: Date.now(),
      conversations,
      aiConfig,
      progress: prog,
    }
  }

  const handleExport = () => {
    setBusy(true)
    setProgressVal(10)
    try {
      const data = collectData()
      setProgressVal(60)
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `aweschool-backup-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      setProgressVal(100)
      toast.success('Տվյալները արտահանվեցին')
      setTimeout(() => setBusy(false), 400)
    } catch {
      toast.error('Արտահանումը ձախողվեց')
      setBusy(false)
    }
  }

  const handleImportFile = (file: File) => {
    setBusy(true)
    setProgressVal(10)
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as BackupData
        if (data.conversations) localStorage.setItem('ai-conversations-storage', JSON.stringify(data.conversations))
        if (data.aiConfig) localStorage.setItem('ai-config-storage', JSON.stringify(data.aiConfig))
        if (data.progress) localStorage.setItem('aweschool-progress', JSON.stringify(data.progress))
        setProgressVal(100)
        toast.success('Տվյալները ներմուծվեցին')
        setTimeout(() => { setBusy(false); onOpenChange(false); window.location.reload() }, 600)
      } catch {
        toast.error('Ներմուծումը ձախողվեց')
        setBusy(false)
      }
    }
    reader.readAsText(file)
  }

  const handleExportLessons = () => {
    setBusy(true)
    try {
      import('@/lib/data/lessons').then(({ modules }) => {
        const blob = new Blob([JSON.stringify({ version: '1.0', type: 'lessons', modules }, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'aweschool-lessons.json'
        a.click()
        URL.revokeObjectURL(url)
        toast.success('Դասերը արտահանվեցին')
        setBusy(false)
      })
    } catch {
      toast.error('Ձախողում')
      setBusy(false)
    }
  }

  const handleShare = async () => {
    const code = progress.shareCode || progress.userId || 'aweschool'
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/messenger?room=${encodeURIComponent(code)}`
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: 'AWESchool', text: 'Join my P2P room.', url })
      } else {
        await navigator.clipboard.writeText(url)
        toast.success('Հղումը պատճենվեց')
      }
    } catch {}
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Տվյալների ներմուծ/արտահանում</DialogTitle>
          <DialogDescription>
            Պահպանիր կամ վերականգնիր քո բոլոր տվյալները։
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={handleExport} disabled={busy} className="gap-2">
              <Download className="h-4 w-4" /> Արտահանել
            </Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()} disabled={busy} className="gap-2">
              <Upload className="h-4 w-4" /> Ներմուծել
            </Button>
            <Button variant="secondary" onClick={handleExportLessons} disabled={busy} className="gap-2">
              <FileJson className="h-4 w-4" /> Դասերը
            </Button>
            <Button onClick={handleShare} disabled={busy} className="gap-2 bg-[#229ED9] hover:bg-[#1c8fc0]">
              <Send className="h-4 w-4" /> Հղում
            </Button>
          </div>

          {busy && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <Progress value={progressVal} className="flex-1" />
            </div>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) handleImportFile(f)
              e.target.value = ''
            }}
          />

          <p className="text-xs text-muted-foreground">
            Ներառվում է՝ զրույցներ, կարգավորումներ, առաջընթաց, նվաճումներ և P2P կոնտակտներ։
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
