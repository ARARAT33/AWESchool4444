'use client'

import { useState } from 'react'
import confetti from 'canvas-confetti'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Lesson, StageExam } from '@/lib/data/subjects'
import { useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

export function ExamView({ lesson, stageExam, subjectId, nextLessonId, onCancel, onComplete }: { lesson?: Lesson; stageExam?: StageExam; subjectId: string; nextLessonId?: string; onCancel: () => void; onComplete: () => void }) {
  const exam = stageExam || lesson
  const [selected, setSelected] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const { markLessonComplete, passStageExam } = useProgressStore()
  if (!exam) return null
  const questions = 'questions' in exam ? exam.questions : exam.quiz
  const score = questions.reduce((sum, question, index) => sum + (selected[index] === question.answer ? 1 : 0), 0)
  const passed = score >= Math.ceil(questions.length * ('questions' in exam ? exam.passPercent / 100 : 0.6))
  const submit = () => {
    setSubmitted(true)
    if (passed) {
      if (lesson) markLessonComplete(lesson.id, 30)
      if (stageExam) passStageExam(stageExam.id, stageExam.points)
      confetti({ particleCount: 120, spread: 75, origin: { y: 0.6 } })
      toast.success('Գերազանց արդյունք։ Նոր նվաճում ստացար։')
    }
  }
  return <div className="max-w-3xl mx-auto"><Button variant="ghost" onClick={onCancel} className="mb-4"><ArrowLeft className="w-4 h-4 mr-2" /> Վերադառնալ</Button><Card className="p-5 md:p-8"><h1 className="text-2xl font-bold">{lesson?.icon || '🏆'} {exam.title} — քննություն</h1><p className="text-slate-500 mt-1">{stageExam ? 'Փուլի քննությունը պահանջում է առնվազն 75% ճիշտ պատասխան։' : 'Ընտրիր մեկ պատասխան յուրաքանչյուր հարցի համար։'}</p><div className="space-y-5 mt-7">{questions.map((question, index) => <div key={question.question} className="rounded-xl border p-4"><p className="font-semibold mb-3">{index + 1}. {question.question}</p><div className="grid gap-2">{question.options.map((option, optionIndex) => <button key={option} onClick={() => !submitted && setSelected({ ...selected, [index]: optionIndex })} className={`text-left p-3 rounded-lg border transition ${selected[index] === optionIndex ? 'border-violet-500 bg-violet-50' : 'hover:bg-slate-50'} ${submitted && optionIndex === question.answer ? 'border-emerald-500 bg-emerald-50' : ''}`}>{option}</button>)}</div>{submitted && <p className="text-sm text-slate-500 mt-2">{question.explanation}</p>}</div>)}</div>{!submitted ? <Button className="mt-6 w-full" disabled={Object.keys(selected).length !== questions.length} onClick={submit}>Ստուգել պատասխանները</Button> : <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-center"><CheckCircle2 className="mx-auto text-emerald-600 mb-2" /><h2 className="font-bold text-xl">{score}/{questions.length} ճիշտ պատասխան</h2><p className="text-slate-600 mt-1">{passed ? 'Քննությունը հաջողությամբ ավարտված է։' : 'Կրկնիր նյութը և փորձիր նորից։'}</p><div className="flex gap-2 justify-center mt-4"><Button variant="outline" onClick={onCancel}>Վերանայել նյութը</Button>{passed && <Button onClick={onComplete}>{nextLessonId ? 'Հաջորդ դասը' : 'Շարունակել'}</Button>}</div></div>}</Card></div>
}
