import { LessonView } from '@/components/lesson-view'
import { AppLayout } from '@/components/app-layout'
import { modules } from '@/lib/data/lessons'

export function generateStaticParams() {
  const lessonIds: { lessonId: string }[] = []
  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      lessonIds.push({ lessonId: lesson.id })
    }
  }
  return lessonIds
}

export default function LessonPage() {
  return (
    <AppLayout>
      <LessonView />
    </AppLayout>
  )
}
