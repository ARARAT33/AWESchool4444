export interface Lesson {
  id: string
  title: string
  content: string
  duration: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  order: number
}

export interface Subject {
  id: string
  name: string
  description: string
  icon: string
  color: string
  category: 'core' | 'science' | 'language' | 'computer' | 'art' | 'university'
  tags: string[]
  difficulty: 'mixed' | 'beginner' | 'intermediate' | 'advanced'
  lessons: Lesson[]
}

export interface UniversityBook {
  id: string
  subjectId: string
  title: string
  pages: BookPage[]
}

export interface BookPage {
  pageNumber: number
  content: string
  title: string
}
