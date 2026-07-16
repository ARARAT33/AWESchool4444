'use client'

import { useState } from 'react'
import confetti from 'canvas-confetti'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Lesson } from '@/lib/data/subjects'
import { useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

export function ExamView({ lesson, subjectId, nextLessonId, onCancel, onComplete }: { lesson: Lesson; subjectId: string; nextLessonId?: string; onCancel: () => void; onComplete: () => void }) {
  const [selected, setSelected] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const markLessonComplete = useProgressStore((state) => state.markLessonComplete)
  const score = lesson.quiz.reduce((sum, question, index) => sum + (selected[index] === question.answer ? 1 : 0), 0)
  const passed = score >= Math.ceil(lesson.quiz.length * 0.6)
  const submit = () => {
    setSubmitted(true)
    if (passed) {
      markLessonComplete(lesson.id, 30)
      confetti({ particleCount: 120, spread: 75, origin: { y: 0.6 } })
      toast.success('Գերազանց արդյունք։ Նոր նվաճում ստացար։')
    }
  }
  return <div className="max-w-3xl mx-auto"><Button variant="ghost" onClick={onCancel} className="mb-4"><ArrowLeft className="w-4 h-4 mr-2" /> Դասին վերադառնալ</Button><Card className="p-5 md:p-8"><h1 className="text-2xl font-bold">{lesson.icon} {lesson.title} — քննություն</h1><p className="text-slate-500 mt-1">Ընտրիր մեկ պատասխան յուրաքանչյուր հարցի համար։</p><div className="space-y-5 mt-7">{lesson.quiz.map((question, index) => <div key={question.question} className="rounded-xl border p-4"><p className="font-semibold mb-3">{index + 1}. {question.question}</p><div className="grid gap-2">{question.options.map((option, optionIndex) => <button key={option} onClick={() => !submitted && setSelected({ ...selected, [index]: optionIndex })} className={`text-left p-3 rounded-lg border transition ${selected[index] === optionIndex ? 'border-violet-500 bg-violet-50' : 'hover:bg-slate-50'} ${submitted && optionIndex === question.answer ? 'border-emerald-500 bg-emerald-50' : ''}`}>{option}</button>)}</div>{submitted && <p className="text-sm text-slate-500 mt-2">{question.explanation}</p>}</div>)}</div>{!submitted ? <Button className="mt-6 w-full" disabled={Object.keys(selected).length !== lesson.quiz.length} onClick={submit}>Ստուգել պատասխանները</Button> : <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-center"><CheckCircle2 className="mx-auto text-emerald-600 mb-2" /><h2 className="font-bold text-xl">{score}/{lesson.quiz.length} ճիշտ պատասխան</h2><p className="text-slate-600 mt-1">{passed ? 'Դասը հաջողությամբ ավարտված է։' : 'Կրկնիր նյութը և փորձիր նորից։'}</p><div className="flex gap-2 justify-center mt-4"><Button variant="outline" onClick={onCancel}>Վերանայել դասը</Button>{passed && <Button onClick={onComplete}>{nextLessonId ? 'Հաջորդ դասը' : 'Առարկաների էջ'}</Button>}</div></div>}</Card></div>
}
