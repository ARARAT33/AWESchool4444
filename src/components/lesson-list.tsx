'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Search, Lock, Check, Star, BookOpen, Filter, Flame, Trophy,
} from 'lucide-react'
import { modules } from '@/lib/data/lessons'
import { useProgressStore } from '@/lib/store/progress'
import { cn } from '@/lib/utils'
import type { Difficulty } from '@/lib/data/lessons'

const difficultyColor: Record<Difficulty, string> = {
  easy: 'bg-green-500/15 text-green-600',
  medium: 'bg-amber-500/15 text-amber-600',
  hard: 'bg-red-500/15 text-red-600',
}
const difficultyLabel: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

export function LessonList() {
  const router = useRouter()
  const progress = useProgressStore()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Difficulty | 'all'>('all')

  const stats = useMemo(() => {
    const total = modules.reduce((a, m) => a + m.lessons.length, 0)
    const done = progress.getCompletedCount()
    return { total, done }
  }, [progress])

  const openLesson = (id: string, unlocked: boolean) => {
    if (unlocked) router.push(`/lessons/${id}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Դասերը · Lessons</h1>
          <p className="text-sm text-muted-foreground">
            {stats.done}/{stats.total} ավարտված · {progress.totalPoints} միավոր · 🔥 {progress.streak} օր
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Որոնել դաս..."
              className="w-48 pl-8"
            />
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {(['all', 'easy', 'medium', 'hard'] as const).map((d) => (
          <button
            key={d}
            onClick={() => setFilter(d)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium transition',
              filter === d ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'
            )}
          >
            {d === 'all' ? 'Բոլորը' : difficultyLabel[d]}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {modules.map((module) => {
          const completedInModule = module.lessons.filter((l) => progress.isLessonCompleted(l.id)).length
          const pct = Math.round((completedInModule / module.lessons.length) * 100)
          const visibleLessons = module.lessons.filter((l) =>
            (filter === 'all' || l.difficulty === filter) &&
            (l.title.toLowerCase().includes(query.toLowerCase()) || l.titleEn.toLowerCase().includes(query.toLowerCase()))
          )
          if (visibleLessons.length === 0) return null
          return (
            <section key={module.id}>
              <div className="mb-3 flex items-center gap-3">
                <span className="text-2xl">{module.icon}</span>
                <div className="flex-1">
                  <h2 className="text-lg font-bold">{module.title}</h2>
                  <p className="text-xs text-muted-foreground">{module.description}</p>
                </div>
                <div className="w-40">
                  <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                    <span>{completedInModule}/{module.lessons.length}</span>
                    <span>{pct}%</span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visibleLessons.map((lesson, idx) => {
                  const unlocked = progress.isLessonUnlocked(lesson.id, lesson.prerequisites)
                  const done = progress.isLessonCompleted(lesson.id)
                  return (
                    <motion.div
                      key={lesson.id}
                      whileHover={{ scale: unlocked ? 1.02 : 1 }}
                      whileTap={{ scale: unlocked ? 0.98 : 1 }}
                    >
                      <Card
                        onClick={() => openLesson(lesson.id, unlocked)}
                        className={cn(
                          'cursor-pointer p-4 transition-all',
                          unlocked ? 'hover:shadow-md hover:border-primary/50' : 'cursor-not-allowed opacity-70'
                        )}
                      >
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-bold">
                              {idx + 1}
                            </span>
                            {done ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : !unlocked ? (
                              <Lock className="h-4 w-4 text-muted-foreground" />
                            ) : null}
                          </div>
                          <div className="flex gap-1">
                            {progress.favoriteLessons.includes(lesson.id) && <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />}
                            <Badge className={cn('text-[10px]', difficultyColor[lesson.difficulty])}>
                              {difficultyLabel[lesson.difficulty]}
                            </Badge>
                          </div>
                        </div>
                        <h3 className="font-semibold leading-tight">{lesson.title}</h3>
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{lesson.description}</p>
                        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Trophy className="h-3 w-3" /> {lesson.points} միավոր</span>
                          <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {lesson.duration} ր</span>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
