'use client'

import { LessonList } from '@/components/lesson-list'
import { AppLayout } from '@/components/app-layout'

export default function LessonsPage() {
  return (
    <AppLayout>
      <LessonList />
    </AppLayout>
  )
}
