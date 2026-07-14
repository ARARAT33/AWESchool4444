/**
 * Curriculum-Based Lesson Generator
 * 
 * This generator creates lessons based on subject-specific curricula,
 * ensuring no cross-contamination between subjects and no duplicates.
 */

import { Lesson } from '../types'
import { generateLessonHash, checkLessonUniqueness } from './lesson-uniqueness-system'
import { mathTopics, MathTopic } from './curriculums/math-curriculum'
import { physicsTopics, PhysicsTopic } from './curriculums/physics-curriculum'

// Subject-specific topic databases
const subjectTopicDatabases: Record<string, any[]> = {
  math: mathTopics,
  physics: physicsTopics,
  // Add more subjects as curriculums are created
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
  category?: string
  difficulty?: string
}

/**
 * Generate a single lesson from a topic
 */
function generateLessonFromTopic(
  subjectId: string,
  subjectName: string,
  topic: TopicLike,
  order: number
): Lesson {
  const keywords = subjectKeywords[subjectId] || []
  const primaryKeyword = keywords[Math.floor(Math.random() * keywords.length)]
  
  return {
    id: `${subjectId}-${topic.id}-${order}`,
    order,
    title: `${topic.title}: ${subjectName}`,
    subtitle: topic.subtitle,
    duration: Math.floor(Math.random() * 10) + 5, // 5-15 minutes
    icon: getSubjectIcon(subjectId),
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
    quiz: generateQuizForTopic(topic, subjectName, primaryKeyword)
  }
}

/**
 * Generate quiz questions for a topic
 */
function generateQuizForTopic(topic: TopicLike, subjectName: string, keyword: string) {
  return [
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
    },
    {
      question: `Ո՞րն է ${keyword}-ի դերը ${subjectName}-ում:`,
      options: [
        `Հիմնարար հասկացություն է`,
        `Երկրորդական նշանակություն ունի`,
        `Կապ չունի ${subjectName}-ի հետ`,
        `Սխալ տարբերակ`
      ],
      correctAnswer: 0,
      explanation: `${keyword}-ը հիմնարար հասկացություն է ${subjectName}-ում:`
    },
    {
      question: `Ինչպե՞ս է կիրառվում ${topic.title}-ը գործնականում:`,
      options: [
        `Իրական խնդիրների լուծման համար`,
        `Միայն տեսական նպատակներով`,
        `Չի կիրառվում գործնականում`,
        `Միայն քննությունների համար`
      ],
      correctAnswer: 0,
      explanation: `${topic.title}-ը լայնորեն կիրառվում է իրական խնդիրներ լուծելու համար:`
    }
  ]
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

/**
 * Generate lessons for a subject using its curriculum
 * Ensures uniqueness and subject isolation
 */
export function generateCurriculumLessons(
  subjectId: string,
  subjectName: string,
  targetCount: number = 50,
  existingLessons: Lesson[] = []
): Lesson[] {
  const topics = subjectTopicDatabases[subjectId]
  
  if (!topics || topics.length === 0) {
    console.warn(`No curriculum found for subject: ${subjectId}`)
    return []
  }

  const lessons: Lesson[] = []
  const usedTopicIds = new Set<string>()
  
  // Check existing lessons for used topics
  existingLessons.forEach(lesson => {
    const hash = generateLessonHash(lesson)
    usedTopicIds.add(hash)
  })

  let order = existingLessons.length + 1
  let attempts = 0
  const maxAttempts = targetCount * 3

  while (lessons.length < targetCount && attempts < maxAttempts) {
    attempts++
    
    // Select random topic from curriculum
    const topicIndex = Math.floor(Math.random() * topics.length)
    const topic: TopicLike = topics[topicIndex]
    
    // Skip if already used
    if (usedTopicIds.has(topic.id)) {
      continue
    }

    // Generate lesson
    const newLesson = generateLessonFromTopic(subjectId, subjectName, topic, order)
    
    // Check uniqueness against all existing lessons
    const uniquenessCheck = checkLessonUniqueness(newLesson, [...existingLessons, ...lessons], 0.85)
    
    if (!uniquenessCheck.isDuplicate) {
      lessons.push(newLesson)
      usedTopicIds.add(topic.id)
      order++
    }
  }

  return lessons
}

/**
 * Validate that all lessons in a subject belong to that subject
 */
export function validateSubjectIsolation(
  lessons: Lesson[],
  subjectId: string
): { valid: boolean; invalidLessons: Lesson[] } {
  const allowedKeywords = subjectKeywords[subjectId] || []
  const invalidLessons: Lesson[] = []

  for (const lesson of lessons) {
    const content = `
      ${lesson.title}
      ${lesson.content.intro}
      ${lesson.content.sections.map(s => s.body).join(' ')}
    `.toLowerCase()

    // Check if lesson contains keywords from other subjects
    for (const [otherSubject, keywords] of Object.entries(subjectKeywords)) {
      if (otherSubject !== subjectId) {
        for (const keyword of keywords) {
          if (content.includes(keyword.toLowerCase()) && !allowedKeywords.includes(keyword)) {
            invalidLessons.push(lesson)
            break
          }
        }
      }
    }
  }

  return {
    valid: invalidLessons.length === 0,
    invalidLessons
  }
}

/**
 * Run full test suite on lesson database
 */
export function runLessonTests(allSubjects: Array<{ id: string; name: string; lessons: Lesson[] }>) {
  const results = {
    totalLessons: 0,
    duplicateLessons: 0,
    crossContamination: 0,
    similarContent: 0,
    passed: true,
    errors: [] as string[]
  }

  const allLessonsMap = new Map<string, Lesson>()
  
  // Collect all lessons
  for (const subject of allSubjects) {
    for (const lesson of subject.lessons) {
      results.totalLessons++
      
      // Check for exact duplicates using hash
      const hash = generateLessonHash(lesson)
      if (allLessonsMap.has(hash)) {
        results.duplicateLessons++
        results.passed = false
        results.errors.push(`Duplicate lesson found: ${lesson.title} in ${subject.name}`)
      } else {
        allLessonsMap.set(hash, lesson)
      }
      
      // Check for cross-contamination
      const validation = validateSubjectIsolation([lesson], subject.id)
      if (!validation.valid) {
        results.crossContamination++
        results.passed = false
        results.errors.push(`Cross-contamination in ${subject.name}: ${lesson.title}`)
      }
    }
  }

  // Check for similar content across all lessons
  const allLessons = Array.from(allLessonsMap.values())
  for (let i = 0; i < allLessons.length; i++) {
    for (let j = i + 1; j < allLessons.length; j++) {
      const similarity = calculateSimilarity(allLessons[i], allLessons[j])
      if (similarity > 0.9) {
        results.similarContent++
        results.passed = false
        results.errors.push(`Similar content: ${allLessons[i].title} and ${allLessons[j].title}`)
      }
    }
  }

  return results
}

/**
 * Calculate similarity between two lessons
 */
function calculateSimilarity(lesson1: Lesson, lesson2: Lesson): number {
  const str1 = `${lesson1.title} ${lesson1.content.intro}`.toLowerCase()
  const str2 = `${lesson2.title} ${lesson2.content.intro}`.toLowerCase()
  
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
