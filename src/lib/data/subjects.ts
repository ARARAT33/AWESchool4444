export const subjects: any[] = []

export function getSubject(id: string) {
  return subjects.find(s => s.id === id) || null
}

export function getLesson(subjectId: string, lessonId: string) {
  const subject = getSubject(subjectId)
  if (!subject) return null
  return subject.lessons?.find((l: any) => l.id === lessonId) || null
}
