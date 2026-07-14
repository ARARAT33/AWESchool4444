/**
 * Lesson Generator - Updated with Subject Isolation
 * 
 * This generator now uses subject-specific curricula instead of shared THEMES.
 * Each subject has its own topic database to prevent cross-contamination.
 */

import { Lesson } from '../types'
import { generateLessonHash, checkLessonUniqueness } from './lesson-uniqueness-system'

// Export for backward compatibility (but deprecated)
export const THEMES = [] // Deprecated - use subject-specific curricula instead

// Import subject-specific curriculums
import { mathTopics } from './curriculums/math-curriculum'
import { physicsTopics } from './curriculums/physics-curriculum'

// Subject-specific topic databases
const subjectTopicDatabases: Record<string, any[]> = {
  math: mathTopics,
  physics: physicsTopics,
}

// Subject-specific keywords for content generation
const subjectKeywords: Record<string, string[]> = {
  math: ['թվեր', 'հավասարում', 'ֆունկցիա', 'երկրաչափություն', 'հանրահաշիվ'],
  physics: ['շարժում', 'ուժ', 'էներգիա', 'լույս', 'էլեկտրականություն'],
  geography: ['մայրցամաք', 'երկիր', 'կլիմա', 'օվկիանոս', 'բնություն'],
  chemistry: ['նյութ', 'ռեակցիա', 'ատոմ', 'մոլեկուլ', 'քիմիա'],
  biology: ['բջիջ', 'օրգանիզմ', 'ԴՆԹ', 'էվոլյուցիա', 'կենսաբանություն'],
  programming: ['ծրագրավորում', 'կոդ', 'ալգորիթմ', 'Python', 'JavaScript'],
  history: ['պատմություն', 'իրադարձություն', 'դար', 'թագավոր', 'պատերազմ'],
}

interface TopicLike {
  id: string
  title: string
  subtitle: string
  keywords: string[]
}

/**
 * Generate lessons for a subject using its curriculum
 * Ensures uniqueness and subject isolation
 */
export function generateAdditionalLessons(
  subjectKey: string,
  subjectName: string,
  startIndex: number,
  targetCount: number = 80
): Lesson[] {
  const topics = subjectTopicDatabases[subjectKey] || []
  
  if (topics.length === 0) {
    console.warn(`No curriculum found for subject: ${subjectKey}`)
    return []
  }

  const lessons: Lesson[] = []
  const usedTopicIds = new Set<string>()
  const keywords = subjectKeywords[subjectKey] || []
  
  let order = startIndex + 1
  let attempts = 0
  const maxAttempts = (targetCount - startIndex) * 3

  while (lessons.length < (targetCount - startIndex) && attempts < maxAttempts) {
    attempts++
    
    // Select random topic from curriculum
    const topicIndex = Math.floor(Math.random() * topics.length)
    const topic: TopicLike = topics[topicIndex]
    
    // Skip if already used
    if (usedTopicIds.has(topic.id)) {
      continue
    }

    const primaryKeyword = keywords[Math.floor(Math.random() * keywords.length)]
    
    // Generate lesson from topic
    const newLesson: Lesson = {
      id: `${subjectKey}-${topic.id}-${order}`,
      order,
      title: `${topic.title}: ${subjectName}`,
      subtitle: topic.subtitle,
      duration: Math.floor(Math.random() * 10) + 5,
      icon: getSubjectIcon(subjectKey),
      content: {
        intro: `Այս դասը նվիրված է «${topic.title}» թեմային ${subjectName} առարկայի շրջանակներում: ${topic.subtitle}:`,
        sections: [
          {
            heading: `Տեսական Մաս: ${topic.title}`,
            body: `${subjectName} ոլորտում «${topic.title.toLowerCase()}» հասկացությունը կարևոր նշանակություն ունի: Այս բաժնում մենք կուսումնասիրենք հիմնական դրույթները, սահմանումները և ${primaryKeyword}-ի կիրառությունը:`,
            example: `Օրինակ, երբ դիտարկում ենք ${topic.subtitle.toLowerCase()}, կարևոր է հասկանալ հիմնական սկզբունքները:`
          },
          {
            heading: 'Գործնական Կիրառություն',
            body: `Տեսական գիտելիքները կիրառվում են իրական խնդիրներ լուծելու համար: ${subjectName}-ի այս բաժինը օգնում է զարգացնել վերլուծական մտածողություն:`,
            example: `Գործնականում ${topic.title.toLowerCase()} կարող է կիրառվել տարբեր իրավիճակներում:`
          }
        ],
        summary: `Ամփոփելով՝ ${topic.title} թեման ${subjectName}-ում հիմնարար նշանակություն ունի հետագա ուսումնասիրությունների համար:`,
        keyTerms: [
          { term: topic.title, definition: `${topic.subtitle} - հիմնական հասկացություն ${subjectName}-ում` },
          { term: primaryKeyword, definition: `Կարևոր տերմին, որը կապված է ${topic.title}-ի հետ` }
        ]
      },
      quiz: [
        {
          question: `Ի՞նչ է ուսումնասիրում «${topic.title}» թեման:`,
          options: [
            topic.subtitle,
            `Այլ թեմա ${subjectName}-ից`,
            `Չառնչվող նյութ`,
            `Սխալ պատասխան`
          ],
          correctAnswer: 0,
          explanation: `${topic.title}-ը ուսումնասիրում է ${topic.subtitle.toLowerCase()}:`
        }
      ]
    }
    
    // Check uniqueness
    const uniquenessCheck = checkLessonUniqueness(newLesson, lessons, 0.85)
    
    if (!uniquenessCheck.isDuplicate) {
      lessons.push(newLesson)
      usedTopicIds.add(topic.id)
      order++
    }
  }

  return lessons
}

/**
 * Get subject icon
 */
function getSubjectIcon(subjectId: string): string {
  const icons: Record<string, string> = {
    math: '🔢',
    physics: '⚛️',
    geography: '🌍',
    chemistry: '🧪',
    biology: '🔬',
    programming: '💻',
    history: '🏛️',
    english: '🔤',
  }
  return icons[subjectId] || '📚'
}
