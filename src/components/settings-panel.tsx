'use client'

import { useState } from 'react'
import QRCode from 'qrcode'
import { Palette, Settings, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useProgressStore } from '@/lib/store/progress'
import { useThemeAndFont, Theme, FontSize } from '@/hooks/use-theme-font'
import { FileExportImport } from '@/components/file-export-import'

const avatars = ['🦊', '🐼', '🦁', '🐯', '🦄', '🐸', '🐱', '🐶']

export function SettingsPanel() {
  const [open, setOpen] = useState(false)
  const [qr, setQr] = useState('')
  const { userName, setUserName, avatar, setAvatar, dailyGoal, setDailyGoal, resetProgress } = useProgressStore()
  const { theme, fontSize, setTheme, setFontSize } = useThemeAndFont()
  const [name, setName] = useState(userName)
  const makeQr = async () => setQr(await QRCode.toDataURL(`AWESchool:${useProgressStore.getState().shareCode || useProgressStore.getState().userId}`))
  return <div className="relative"><Button variant="ghost" size="sm" onClick={() => setOpen(!open)} title="Կարգավորումներ"><Settings className="w-5 h-5 text-slate-600" /></Button>{open && <Card className="absolute right-0 top-10 z-[60] w-80 p-4 shadow-2xl bg-white"><div className="flex items-center gap-2 font-bold text-lg"><UserRound className="w-5 h-5 text-violet-600" /> Կարգավորումներ</div><label className="text-sm text-slate-500 block mt-4">Անուն</label><Input value={name} onChange={(event) => setName(event.target.value)} onBlur={() => setUserName(name.trim())} className="mt-1" /><label className="text-sm text-slate-500 block mt-3">Ավատար</label><div className="flex flex-wrap gap-1 mt-1">{avatars.map((item) => <button key={item} onClick={() => setAvatar(item)} className={`text-2xl p-1 rounded ${avatar === item ? 'bg-violet-100 ring-2 ring-violet-400' : ''}`}>{item}</button>)}</div><div className="flex items-center gap-2 mt-4 text-sm"><Palette className="w-4 h-4" /> Թեմա</div><select value={theme} onChange={(event) => setTheme(event.target.value as Theme)} className="w-full border rounded-md p-2 mt-1 bg-white"><option value="system">Համակարգային</option><option value="light">Բաց</option><option value="dark">Մուգ</option></select><label className="text-sm text-slate-500 block mt-3">Օրական դասերի նպատակ</label><Input type="number" min={1} max={20} value={dailyGoal} onChange={(event) => setDailyGoal(Number(event.target.value))} className="mt-1" /><label className="text-sm text-slate-500 block mt-3">Տառաչափ</label><select value={fontSize} onChange={(event) => setFontSize(event.target.value as FontSize)} className="w-full border rounded-md p-2 mt-1 bg-white"><option value="small">Փոքր</option><option value="medium">Միջին</option><option value="large">Մեծ</option></select><div className="border-t mt-4 pt-4"><FileExportImport variant="panel" /><Button variant="outline" className="w-full mt-2" onClick={makeQr}>Ցուցադրել QR կոդը</Button>{qr && <img src={qr} alt="Առաջընթացի QR կոդ" className="w-36 h-36 mx-auto mt-3" />}<Button variant="ghost" className="w-full mt-2 text-red-600" onClick={() => { if (confirm('Ջնջե՞լ առաջընթացը։')) resetProgress() }}>Մաքրել առաջընթացը</Button></div></Card>}</div>
}
