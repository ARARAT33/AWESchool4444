'use client'

import { subjects } from '@/lib/data/subjects'
import { Card } from '@/components/ui/card'

interface SubjectGridProps {
  onSelectSubject: (subjectId: string) => void
  onSelectLesson?: (subjectId: string, lessonId: string) => void
  onSelectUniversity?: (subjectId: string) => void
}

export function SubjectGrid({
  onSelectSubject,
}: SubjectGridProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        📚 Առարկաներ
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Card
            key={subject.id}
            className="p-4 cursor-pointer hover:scale-105 transition-all"
            onClick={() => onSelectSubject(subject.id)}
          >
            <div className="text-4xl mb-3">
              {subject.icon}
            </div>

            <h3 className="text-lg font-bold">
              {subject.name}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {subject.lessons?.length ?? 0} դաս
            </p>
          </Card>
        ))}
      </div>
    </div>
  )
}