
'use client'

import { useCallback } from 'react'
import { Lesson, Subject } from '@/lib/types'

// Fallback to Armenian texts (if they were translated via keys in hy.ts, we can still use the i18n lookup, 
// but wait, is the original text in Armenian or English? The original `lesson.title` is in Armenian).
import { t as translate } from '@/lib/i18n'

export function useTranslation() {
  const language = 'hy'
  
  const t = useCallback((key: string) => translate(key, 'hy'), [])
  const langInfo = { code: 'hy', name: 'Հայերեն', flag: '🇦🇲', nativeName: 'Հայերեն' }

  const tText = useCallback((text: string): string => text, [])

  const tLesson = useCallback((lesson: Lesson): Lesson => lesson, [])

  const tSubject = useCallback((subject: Subject): Subject => subject, [])

  return { t, language, langInfo, tLesson, tSubject, tText }
}

