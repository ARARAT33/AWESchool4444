'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowRight } from 'lucide-react'
import { modules } from '@/lib/data/lessons'
import { useProgressStore } from '@/lib/store/progress'
import { cn } from '@/lib/utils'

interface SubjectGridProps {
  onSelectModule: (moduleId: string) => void
}

export function SubjectGrid({ onSelectModule }: SubjectGridProps) {
  const progress = useProgressStore()

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Ուսումնական մոդուլներ</h2>
        <p className="text-sm text-muted-foreground">Ընտրիր առարկա և սկսիր սովորել</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => {
          const completed = module.lessons.filter((l) => progress.isLessonCompleted(l.id)).length
          const pct = module.lessons.length ? Math.round((completed / module.lessons.length) * 100) : 0
          return (
            <motion.div
              key={module.id}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Card
                onClick={() => onSelectModule(module.id)}
                className="group cursor-pointer overflow-hidden p-0"
              >
                <div className={cn('flex h-24 items-center justify-center bg-gradient-to-br', module.color)}>
                  <span className="text-5xl drop-shadow-sm">{module.icon}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">{module.title}</h3>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{module.description}</p>
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>{module.lessons.length} դաս</span>
                      <span>{completed} ավարտված</span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
