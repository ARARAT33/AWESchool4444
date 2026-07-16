'use client'

import { useEffect } from 'react'
import { ArrowLeft, Bookmark, Check, Heart, Lock, PlayCircle } from 'lucide-react'
import { Lesson } from '@/lib/data/subjects'
import { useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

export function LessonView({ lesson, subjectId, isUnlocked, onBack, onStartExam }: { lesson: Lesson; subjectId: string; isUnlocked: boolean; onBack: () => void; onStartExam: () => void }) {
  const { markLessonComplete, addRecentlyViewed, addStudyTime, completedLessons, favoriteLessons, bookmarks, toggleFavorite, toggleBookmark } = useProgressStore()
  const done = (completedLessons[lesson.id] ?? 0) >= 60
  useEffect(() => { addRecentlyViewed(lesson.id) }, [lesson.id, addRecentlyViewed])
  if (!isUnlocked) return <Card className="max-w-2xl mx-auto p-8 text-center"><Lock className="mx-auto mb-3 text-slate-400" /><h1 className="text-xl font-bold">Դասը դեռ փակ է</h1><Button onClick={onBack} className="mt-4">Վերադառնալ</Button></Card>
  return <div className="max-w-3xl mx-auto"><Button variant="ghost" onClick={onBack} className="mb-4"><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><Card className="p-5 md:p-8"><div className="flex justify-between gap-3"><div><div className="text-5xl mb-3">{lesson.icon}</div><h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1><p className="text-slate-500 mt-2">{lesson.summary}</p></div><div className="flex gap-1"><Button variant="ghost" size="icon" onClick={() => toggleFavorite(lesson.id)}><Heart className={favoriteLessons.includes(lesson.id) ? 'fill-pink-500 text-pink-500' : ''} /></Button><Button variant="ghost" size="icon" onClick={() => toggleBookmark(lesson.id)}><Bookmark className={bookmarks.includes(lesson.id) ? 'fill-blue-500 text-blue-500' : ''} /></Button></div></div><div className="prose prose-slate max-w-none mt-7">{lesson.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="rounded-xl bg-violet-50 p-4 mt-6"><h2 className="font-bold text-violet-900 mb-2">Հիշիր</h2><ul className="list-disc list-inside space-y-1 text-violet-900">{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul></div><div className="flex flex-wrap gap-3 mt-7"><Button onClick={() => { markLessonComplete(lesson.id); addStudyTime(10); toast.success('Դասը նշվեց որպես ավարտված։ +20 միավոր') }} disabled={done}><Check className="w-4 h-4 mr-2" /> {done ? 'Ավարտված է' : 'Նշել ավարտված'}</Button><Button variant="outline" onClick={onStartExam}><PlayCircle className="w-4 h-4 mr-2" /> Անցնել քննություն</Button></div></Card></div>
}
