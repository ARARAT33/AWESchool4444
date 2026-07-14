/**
 * Lesson Uniqueness System - Դասերի Եզակիության Համակարգ
 * 
 * Այս համակարգը ապահովում է, որ՝
 * - Նույն դասը չի կրկնվում
 * - Նույն բովանդակությունը չի կրկնվում
 * - Առարկաները չեն խառնվում
 * - Նոր դասերը միշտ ստուգվում են մինչև ավելացվելը
 */

import { Lesson } from '../types'

/**
 * Ստեղծում է եզակի hash/fingerprint դասի համար
 * Հիմնված է վերնագրի, թեմայի և բովանդակության վրա
 */
export function generateLessonHash(lesson: Lesson): string {
  const content = {
    title: lesson.title.toLowerCase().trim(),
    subtitle: (lesson.subtitle || '').toLowerCase().trim(),
    intro: lesson.content.intro.toLowerCase().trim(),
    sections: lesson.content.sections.map(s => ({
      heading: s.heading.toLowerCase().trim(),
      body: s.body.toLowerCase().trim(),
    })),
    quiz: lesson.quiz.map(q => q.question.toLowerCase().trim()),
    keyTerms: (lesson.content.keyTerms || []).map(t => t.term.toLowerCase().trim()),
  }

  const serialized = JSON.stringify(content)
  return simpleHash(serialized)
}

/**
 * Պարզ hash ֆունկցիա տողի համար
 */
function simpleHash(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16)
}

/**
 * Հաշվարկում է նմանության գործակիցը երկու տողերի միջև (0-1)
 * Օգտագործում է Levenshtein distance algorithm
 */
export function calculateSimilarity(str1: string, str2: string): number {
  if (str1 === str2) return 1.0
  if (!str1 || !str2) return 0.0

  const longer = str1.length > str2.length ? str1 : str2
  const shorter = str1.length > str2.length ? str2 : str1

  if (longer.length === 0) return 1.0

  const costs = new Array(shorter.length + 1).fill(0)
  for (let i = 0; i <= shorter.length; i++) costs[i] = i

  for (let i = 1; i <= longer.length; i++) {
    let prev = costs[0]
    costs[0] = i
    for (let j = 1; j <= shorter.length; j++) {
      const temp = costs[j]
      if (longer.charAt(i - 1) === shorter.charAt(j - 1)) {
        costs[j] = prev
      } else {
        costs[j] = Math.min(prev, costs[j], costs[j - 1]) + 1
      }
      prev = temp
    }
  }

  const distance = costs[shorter.length]
  const maxLength = Math.max(str1.length, str2.length)
  return 1 - (distance / maxLength)
}

/**
 * Հաշվարկում է երկու դասերի նմանությունը
 * Վերադարձնում է 0-1 միջակայքում արժեք
 */
export function calculateLessonsSimilarity(lesson1: Lesson, lesson2: Lesson): number {
  const weights = {
    title: 0.25,
    subtitle: 0.1,
    intro: 0.15,
    sections: 0.25,
    quiz: 0.15,
    keyTerms: 0.1,
  }

  // Title similarity
  const titleSim = calculateSimilarity(
    lesson1.title.toLowerCase(),
    lesson2.title.toLowerCase()
  )

  // Subtitle similarity
  const subtitleSim = calculateSimilarity(
    (lesson1.subtitle || '').toLowerCase(),
    (lesson2.subtitle || '').toLowerCase()
  )

  // Intro similarity
  const introSim = calculateSimilarity(
    lesson1.content.intro.toLowerCase(),
    lesson2.content.intro.toLowerCase()
  )

  // Sections similarity (compare headings and bodies)
  const sections1 = lesson1.content.sections.map(s => `${s.heading} ${s.body}`).join(' ').toLowerCase()
  const sections2 = lesson2.content.sections.map(s => `${s.heading} ${s.body}`).join(' ').toLowerCase()
  const sectionsSim = calculateSimilarity(sections1, sections2)

  // Quiz similarity
  const quiz1 = lesson1.quiz.map(q => q.question).join(' ').toLowerCase()
  const quiz2 = lesson2.quiz.map(q => q.question).join(' ').toLowerCase()
  const quizSim = calculateSimilarity(quiz1, quiz2)

  // Key terms similarity
  const terms1 = (lesson1.content.keyTerms || []).map(t => t.term).join(' ').toLowerCase()
  const terms2 = (lesson2.content.keyTerms || []).map(t => t.term).join(' ').toLowerCase()
  const termsSim = calculateSimilarity(terms1, terms2)

  const totalSimilarity =
    titleSim * weights.title +
    subtitleSim * weights.subtitle +
    introSim * weights.intro +
    sectionsSim * weights.sections +
    quizSim * weights.quiz +
    termsSim * weights.keyTerms

  return totalSimilarity
}

/**
 * Ստուգում է, թե արդյոք դասը նման է արդեն գոյություն ունեցող դասերին
 * @param newLesson - Նոր դաս
 * @param existingLessons - Արդեն գոյություն ունեցող դասեր
 * @param threshold - Նմանության շեմ (0-1), default 0.85
 * @returns { isDuplicate: boolean, similarLesson?: Lesson, similarity: number }
 */
export function checkLessonUniqueness(
  newLesson: Lesson,
  existingLessons: Lesson[],
  threshold: number = 0.85
): { isDuplicate: boolean; similarLesson?: Lesson; similarity: number } {
  const newHash = generateLessonHash(newLesson)

  for (const existing of existingLessons) {
    const existingHash = generateLessonHash(existing)

    // Exact hash match
    if (newHash === existingHash) {
      return {
        isDuplicate: true,
        similarLesson: existing,
        similarity: 1.0,
      }
    }

    // Content similarity check
    const similarity = calculateLessonsSimilarity(newLesson, existing)
    if (similarity >= threshold) {
      return {
        isDuplicate: true,
        similarLesson: existing,
        similarity,
      }
    }
  }

  return {
    isDuplicate: false,
    similarity: 0,
  }
}

/**
 * Ստուգում է, թե արդյոք դասը պատկանում է ճիշտ առարկային
 * @param lesson - Դաս
 * @param subjectId - Առարկայի ID
 * @param allowedKeywords - Առարկային վերաբերող բանալի բառեր
 */
export function validateSubjectIsolation(
  lesson: Lesson,
  subjectId: string,
  allowedKeywords: string[]
): { isValid: boolean; invalidKeywords?: string[] } {
  const content = `
    ${lesson.title}
    ${lesson.subtitle || ''}
    ${lesson.content.intro}
    ${lesson.content.sections.map(s => `${s.heading} ${s.body}`).join(' ')}
    ${lesson.content.summary}
  `.toLowerCase()

  const invalidKeywords: string[] = []

  // Ստուգել, որ դասը չի պարունակում այլ առարկաների բանալի բառեր
  const allSubjectKeywords: Record<string, string[]> = {
    math: ['հանրահաշիվ', 'երկրաչափություն', 'թվեր', 'հավասարում', 'ֆունկցիա'],
    physics: ['ֆիզիկա', 'շարժում', 'ուժ', 'էներգիա', 'լույս'],
    chemistry: ['քիմիա', 'նյութ', 'ռեակցիա', 'ատոմ', 'մոլեկուլ'],
    biology: ['կենսաբանություն', 'բջիջ', 'օրգանիզմ', 'ԴՆԹ', 'էվոլյուցիա'],
    geography: ['աշխարհագրություն', 'մայրցամաք', 'երկիր', 'կլիմա', 'օվկիանոս'],
    programming: ['ծրագրավորում', 'կոդ', 'Python', 'JavaScript', 'ալգորիթմ'],
    history: ['պատմություն', 'իրադարձություն', 'դար', 'պատերազմ', 'թագավոր'],
    // ... ավելացնել այլ առարկաներ
  }

  const currentSubjectKeywords = allSubjectKeywords[subjectId] || allowedKeywords

  // Ստուգել այլ առարկաների բառերի առկայությունը
  for (const [otherSubject, keywords] of Object.entries(allSubjectKeywords)) {
    if (otherSubject !== subjectId) {
      for (const keyword of keywords) {
        if (content.includes(keyword.toLowerCase()) && !currentSubjectKeywords.includes(keyword)) {
          invalidKeywords.push(keyword)
        }
      }
    }
  }

  return {
    isValid: invalidKeywords.length === 0,
    invalidKeywords: invalidKeywords.length > 0 ? invalidKeywords : undefined,
  }
}

/**
 * Հեռացնում է կրկնվող դասերը զանգվածից
 */
export function removeDuplicateLessons(lessons: Lesson[], threshold: number = 0.9): Lesson[] {
  const uniqueLessons: Lesson[] = []

  for (const lesson of lessons) {
    const result = checkLessonUniqueness(lesson, uniqueLessons, threshold)
    if (!result.isDuplicate) {
      uniqueLessons.push(lesson)
    }
  }

  return uniqueLessons
}

/**
 * Ստեղծում է եզակի ID դասի համար՝ հիմնված hash-ի վրա
 */
export function generateUniqueLessonId(subjectId: string, lesson: Lesson): string {
  const hash = generateLessonHash(lesson).substring(0, 8)
  return `${subjectId}-${hash}`
}
