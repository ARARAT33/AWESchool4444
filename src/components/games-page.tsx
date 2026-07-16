'use client'

import { useState } from 'react'
import { ArrowLeft, Gamepad2 } from 'lucide-react'
import { subjects } from '@/lib/data/subjects'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

export function GamesPage({ subjectId, onBack, onPlay }: { subjectId?: string; onBack: () => void; onPlay: (id: string) => void }) {
  const subject = subjects.find((item) => item.id === subjectId)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  if (!subject) return <div className="max-w-4xl mx-auto p-5"><Button variant="ghost" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><h1 className="text-3xl font-bold mt-5">Գիտելիքի խաղեր</h1><p className="text-slate-500 mt-1">Ընտրիր առարկա և արագ ստուգիր գիտելիքներդ։</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">{subjects.map((item) => <button key={item.id} onClick={() => onPlay(item.id)} className={`p-5 rounded-xl text-white text-left bg-gradient-to-r ${item.color} hover:scale-[1.02] transition`}><div className="text-4xl">{item.icon}</div><div className="font-bold text-xl mt-2">{item.name}</div><div className="text-sm text-white/80">Արագ վիկտորինա</div></button>)}</div></div>
  const questions = subject.examQuestions
  const current = questions[index]
  const answer = (choice: number) => {
    const correct = choice === current.answer
    if (correct) setScore((value) => value + 1)
    toast[correct ? 'success' : 'error'](correct ? 'Ճիշտ է՛' : 'Փորձիր կրկին։')
    if (index + 1 < questions.length) setIndex((value) => value + 1)
    else toast.success(`Խաղն ավարտվեց՝ ${score + (correct ? 1 : 0)}/${questions.length}`)
  }
  return <div className="max-w-2xl mx-auto p-5"><Button variant="ghost" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" /> Այլ խաղեր</Button><Card className="p-6 mt-4"><div className="flex items-center gap-2 text-violet-600"><Gamepad2 /> <span>{subject.name} — արագ խաղ</span></div><h1 className="text-2xl font-bold mt-4">{current.question}</h1><div className="grid gap-3 mt-6">{current.options.map((option, choice) => <Button key={option} variant="outline" className="justify-start h-auto py-3" onClick={() => answer(choice)}>{option}</Button>)}</div><p className="text-sm text-slate-500 mt-5">Հարց {index + 1}/{questions.length} · Միավոր՝ {score}</p></Card></div>
}
