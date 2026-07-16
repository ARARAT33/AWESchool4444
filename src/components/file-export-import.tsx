'use client'

import { useRef } from 'react'
import { Download, FileUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { exportSignedData, importSignedData } from '@/lib/data-migration'
import { toast } from 'sonner'

export function FileExportImport({ variant = 'buttons' }: { variant?: 'buttons' | 'panel' }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const exportData = () => {
    const blob = new Blob([exportSignedData()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aweschool-progress.json'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Առաջընթացը արտահանվեց։')
  }
  const importData = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = importSignedData(String(reader.result))
      if (result.success) { toast.success('Առաջընթացը ներմուծվեց։'); window.location.reload() } else toast.error(result.error)
    }
    reader.readAsText(file)
  }
  return <div className={variant === 'panel' ? 'flex flex-col gap-2' : 'flex items-center gap-1'}><Button variant="outline" size={variant === 'panel' ? 'default' : 'sm'} onClick={exportData}><Download className="w-4 h-4 mr-1" /> Արտահանել</Button><Button variant="outline" size={variant === 'panel' ? 'default' : 'sm'} onClick={() => inputRef.current?.click()}><FileUp className="w-4 h-4 mr-1" /> Ներմուծել</Button><input ref={inputRef} type="file" accept=".json,application/json" className="hidden" onChange={(event) => { importData(event.target.files?.[0]); event.target.value = '' }} /></div>
}
