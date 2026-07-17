'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download, Upload, Send, Sparkles } from 'lucide-react'
import { useProgressStore } from '@/lib/store/progress'
import { SubjectGrid } from '@/components/subject-grid'
import { ExportImportDialog } from '@/components/file-export-import'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getTelegramUser, initTelegram, telegramShareUrl } from '@/lib/p2p'
import { useConversations } from '@/lib/ai/use-conversations'

export default function Home() {
  const progress = useProgressStore()
  const { createConversation } = useConversations()
  const [exportOpen, setExportOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    initTelegram()
    const tg = getTelegramUser()
    if (tg) {
      progress.setTelegram({
        id: String(tg.id),
        username: tg.username,
        photo: tg.photo_url,
        name: [tg.first_name, tg.last_name].filter(Boolean).join(' '),
      })
      if (!progress.shareCode) progress.setShareCode(tg.username || String(tg.id))
    }
  }, [])

  if (!mounted) return null

  if (!progress.userName) {
    return <WelcomeScreen onStart={(name, avatar) => { progress.setUserName(name); progress.setAvatar(avatar) }} />
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Բարի գալուստ, {progress.userName} 👋</h1>
          <p className="text-sm text-muted-foreground">
            {progress.totalPoints} միավոր · 🔥 {progress.streak} օր · {progress.getCompletedCount()} դաս ավարտված
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => createConversation()} className="gap-2">
            <Plus className="h-4 w-4" /> Նոր զրույց
          </Button>
          <Button variant="outline" onClick={() => setExportOpen(true)} className="gap-2">
            <Download className="h-4 w-4" /> Տվյալներ
          </Button>
        </div>
      </header>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Միավորներ" value={progress.totalPoints} icon={<Sparkles className="h-4 w-4" />} />
        <StatCard label="Շղթա" value={progress.streak} icon={<span>🔥</span>} />
        <StatCard label="Դասեր" value={progress.getCompletedCount()} icon={<span>📚</span>} />
        <StatCard label="Նվաճումներ" value={progress.achievements.length} icon={<span>🏆</span>} />
      </div>

      <SubjectGrid onSelectModule={() => {}} />

      <ExportImportDialog open={exportOpen} onOpenChange={setExportOpen} />
    </div>
  )
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <Card className="p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <p className="mt-1 text-xl font-bold">{value}</p>
    </Card>
  )
}

function WelcomeScreen({ onStart }: { onStart: (name: string, avatar: string) => void }) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState('🦊')
  const [step, setStep] = useState<'name' | 'avatar'>('name')
  const progress = useProgressStore()

  useEffect(() => {
    initTelegram()
    const tg = getTelegramUser()
    if (tg) {
      const suggested = [tg.first_name, tg.last_name].filter(Boolean).join(' ')
      if (suggested) setName(suggested)
    }
  }, [])

  const shareViaTelegram = () => {
    const code = progress.shareCode || progress.userId || 'aweschool'
    window.open(telegramShareUrl(code), '_blank')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-200 via-purple-100 to-pink-100 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-full max-w-md"
      >
        <Card className="p-8 text-center">
          <div className="mb-4 text-7xl">🤖</div>
          <h1 className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
            AWESchool
          </h1>
          <p className="mb-6 mt-2 text-sm text-muted-foreground">
            Քո անհատական AI ուսուցիչը՝ ապահով և հզոր։
          </p>

          {step === 'name' ? (
            <div className="space-y-3">
              <input
                placeholder="Քո անունը"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-center text-lg outline-none focus:ring-2 focus:ring-primary"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) setStep('avatar') }}
                autoFocus
              />
              <Button size="lg" className="w-full" disabled={!name.trim()} onClick={() => setStep('avatar')}>
                Հաջորդը →
              </Button>
              <Button variant="outline" size="sm" className="w-full gap-2 bg-[#229ED9] text-white hover:bg-[#1c8fc0]" onClick={shareViaTelegram}>
                <Send className="h-4 w-4" /> Հրավիրել ընկերոջը Telegram-ով
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">Ընտրիր քո ավատարը</div>
              <div className="grid grid-cols-5 gap-2">
                {['🦊', '🐼', '🦁', '🐯', '🦄', '🐸', '🐵', '🐰', '🐱', '🐶', '🦉', '🐙', '🦋', '🐢', '🦜'].map((av) => (
                  <button
                    key={av}
                    onClick={() => setAvatar(av)}
                    className={`text-3xl rounded-lg p-2 transition ${avatar === av ? 'bg-violet-100 ring-2 ring-violet-500 scale-110' : 'hover:bg-muted'}`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <Button size="lg" className="w-full" onClick={() => onStart(name.trim(), avatar)}>
                Սկսել 🚀
              </Button>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  )
}
