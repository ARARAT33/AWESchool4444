'use client'

import { ArrowLeft, Lock, CheckCircle2, GraduationCap } from 'lucide-react'
import { Subject } from '@/lib/data/subjects'
import { useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function LessonList({ subject, onBack, onSelectLesson }: { subject: Subject; onBack: () => void; onSelectLesson: (id: string) => void }) {
  const completed = useProgressStore((state) => state.completedLessons)
  return <div className="max-w-3xl mx-auto"><Button variant="ghost" onClick={onBack} className="mb-4"><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><Card className="overflow-hidden"><div className={`p-6 text-white bg-gradient-to-r ${subject.color}`}><div className="text-5xl">{subject.icon}</div><h1 className="text-3xl font-bold mt-2">{subject.name}</h1><p className="text-white/85">{subject.description}</p></div><div className="p-4 space-y-3">{subject.lessons.map((item, index) => { const done = (completed[item.id] ?? 0) >= 60; const unlocked = index === 0 || (completed[subject.lessons[index - 1].id] ?? 0) >= 60; return <button key={item.id} disabled={!unlocked} onClick={() => onSelectLesson(item.id)} className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition ${unlocked ? 'hover:border-violet-400 hover:bg-violet-50' : 'opacity-60 cursor-not-allowed'}`}><span className="text-3xl">{item.icon}</span><span className="flex-1"><span className="font-semibold block">{item.order}. {item.title}</span><span className="text-sm text-slate-500">{item.summary}</span></span>{done ? <CheckCircle2 className="text-emerald-500" /> : unlocked ? <span className="text-violet-500">Սկսել →</span> : <Lock className="text-slate-400" />}</button> })}<div className="pt-2 border-t"><div className="flex items-center gap-2 text-sm text-slate-500"><GraduationCap className="w-4 h-4" /> Ավարտիր դասերը՝ հաջորդը բացելու համար</div></div></div></Card></div>
}
