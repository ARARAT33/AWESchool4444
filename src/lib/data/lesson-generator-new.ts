import { Lesson } from '../types'
import { curriculums, CurriculumTopic } from './lesson-database'

// ============================================
// LESSON GENERATOR - Creates 80 lessons per subject
// ============================================

function generateLessonContent(topic: CurriculumTopic, subjectId: string, lessonNumber: number): Lesson {
  const iconMap: Record<string, string> = {
    math: '🔢',
    physics: '⚛️',
    geography: '🌍',
    chemistry: '🧪',
    biology: '🔬',
    history: '🏛️',
    english: '🔤',
    programming: '💻',
    astronomy: '🌌',
    logic: '🧠',
    robotics: '🤖'
  }

  const difficultyDurations: Record<string, number> = {
    beginner: 5,
    intermediate: 7,
    advanced: 10
  }

  const duration = difficultyDurations[topic.difficulty] || 7

  // Generate unique sections based on topic
  const sections = generateSections(topic, subjectId, lessonNumber)

  // Generate quiz questions
  const quiz = generateQuiz(topic, subjectId, lessonNumber)

  return {
    id: `${subjectId}-${lessonNumber}`,
    order: lessonNumber,
    title: topic.title,
    subtitle: topic.subtitle,
    duration,
    icon: iconMap[subjectId] || '📚',
    content: {
      intro: generateIntro(topic, subjectId),
      sections,
      funFact: generateFunFact(topic, subjectId),
      summary: generateSummary(topic)
    },
    quiz,
    usefulLinks: generateUsefulLinks(subjectId)
  }
}

function generateIntro(topic: CurriculumTopic, subjectId: string): string {
  const intros: Record<string, string[]> = {
    math: [
      `Մաթեմատիկայի այս դասում մենք կուսումնասիրենք ${topic.title.toLowerCase()}: ${topic.subtitle.toLowerCase()}:`,
      `Դիտարկենք ${topic.title.toLowerCase()} հասկացությունը ավելի մանրամասն:`,
      `Այս դասը նվիրված է ${topic.title.toLowerCase()} թեմային:`
    ],
    physics: [
      `Ֆիզիկայի այս դասում կուսումնասիրենք ${topic.title.toLowerCase()}: ${topic.subtitle.toLowerCase()}:`,
      `Բնության օրենքները դրսևորվում են ${topic.title.toLowerCase()} երևույթում:`,
      `Ֆիզիկական աշխարհը բացահայտելիս ուսումնասիրենք ${topic.title.toLowerCase()}:`
    ]
  }

  const subjectIntros = intros[subjectId] || intros.math
  return subjectIntros[lessonNumber % subjectIntros.length]
}

function generateSections(topic: CurriculumTopic, subjectId: string, lessonNumber: number): Array<{ heading: string; body: string; visual?: { type: string; emoji: string; description: string }; example?: string }> {
  const sections: Array<{ heading: string; body: string; visual?: { type: string; emoji: string; description: string }; example?: string }> = []

  // Section 1: Basic concept
  sections.push({
    heading: `Ի՞նչ է ${topic.title.toLowerCase()}`,
    body: `${topic.title}-ը ${topic.keywords.join(', ')} հասկացությունների հետ կապված թեմա է: Այն կարևոր դեր է խաղում ${subjectId === 'math' ? 'մաթեմատիկայի' : 'ֆիզիկայի'} մեջ: Այս բաժնում կծանոթանանք հիմնական սահմանումներին և հասկացություններին:`,
    visual: { type: 'illustration', emoji: '📖', description: topic.title },
    example: `Օրինակ՝ ${generateExample(topic, subjectId)}`
  })

  // Section 2: Properties and characteristics
  sections.push({
    heading: `${topic.title}-ի հատկությունները`,
    body: `${topic.title}-ն ունի մի շարք բնութագրիչ հատկություններ: Դրանք ներառում են ${topic.keywords.slice(0, 2).join(' և ')}: Այս հատկությունները թույլ են տալիս հասկանալ երևույթի էությունը:`,
    visual: { type: 'diagram', emoji: '📊', description: 'Հատկությունների սխեմա' },
    example: `Կիրառենք այս հատկությունները գործնականում:`
  })

  // Section 3: Applications
  sections.push({
    heading: `Կիրառությունը գործնականում`,
    body: `${topic.title}-ը կիրառություն ունի կյանքի տարբեր բնագավառներում: Այն օգտագործվում է գիտության, տեխնիկայի և առօրյա կյանքում:`,
    visual: { type: 'illustration', emoji: '🔧', description: 'Կիրառական օրինակներ' },
    example: `Օրինակ՝ ինժեներները օգտագործում են այս գիտելիքները նախագծեր ստեղծելիս:`
  })

  // Section 4: Formulas or rules (for advanced topics)
  if (topic.difficulty !== 'beginner') {
    sections.push({
      heading: `Բանաձևեր և կանոններ`,
      body: `${topic.title}-ի հետ կապված կան կարևոր բանաձևեր և կանոններ, որոնք պետք է իմանալ: Դրանք օգնում են լուծել խնդիրներ և կատարել հաշվարկներ:`,
      visual: { type: 'formula', emoji: '📐', description: 'Բանաձևեր' },
      example: `Կիրառենք բանաձևերը կոնկրետ խնդիրների լուծման համար:`
    })
  }

  // Section 5: Common mistakes
  sections.push({
    heading: `Տարածված սխալներ`,
    body: `Սովորողները հաճախ սխալներ են թույլ տալիս ${topic.title.toLowerCase()} թեման ուսումնասիրելիս: Կարևոր է հասկանալ այդ սխալները և խուսափել դրանցից:`,
    visual: { type: 'illustration', emoji: '⚠️', description: 'Ուշադրություն' },
    example: `Միշտ ստուգեք ձեր հաշվարկները և համոզվեք, որ ճիշտ եք կիրառել կանոնները:`
  })

  return sections
}

function generateExample(topic: CurriculumTopic, subjectId: string): string {
  const examples: Record<string, string[]> = {
    math: [
      'Եթե ունենք 5 խնձոր և ավելացնենք 3-ը, կստանանք 8 խնձոր:',
      'Քառակուսու մակերեսը հավասար է կողմի քառակուսուն:',
      'Եռանկյան անկյունների գումարը միշտ 180 աստիճան է:',
      'Պյութագորասի թեորեմով՝ a² + b² = c²:'
    ],
    physics: [
      'Երբ մարմինը ազատ անկում է կատարում, նրա արագությունը մեծանում է:',
      'Լույսի արագությունը վակուումում հաստատուն է՝ 300,000 կմ/վ:',
      'Էլեկտրական հոսանքի ուժը չափվում է ամպերմետրով:',
      'Ջերմահաղորդականությամբ ջերմությունը փոխանցվում է պինդ մարմիններում:'
    ]
  }

  const subjectExamples = examples[subjectId] || examples.math
  return subjectExamples[topic.id % subjectExamples.length]
}

function generateQuiz(topic: CurriculumTopic, subjectId: string, lessonNumber: number): Array<{ question: string; options: string[]; correctAnswer: number; explanation: string }> {
  const quiz: Array<{ question: string; options: string[]; correctAnswer: number; explanation: string }> = []

  // Question 1: Definition
  quiz.push({
    question: `Ի՞նչ է ${topic.title.toLowerCase()}:`,
    options: [
      `Գիտական հասկացություն`,
      `Չափման միավոր`,
      `Բանաձև`,
      `Գործիք`
    ],
    correctAnswer: 0,
    explanation: `${topic.title}-ը գիտական հասկացություն է, որը նկարագրում է ${topic.keywords[0]} երևույթը:`
  })

  // Question 2: Properties
  quiz.push({
    question: `Ո՞րն է ${topic.title}-ի հիմնական հատկությունը:`,
    options: [
      `${topic.keywords[0] || 'Հատկություն 1'}`,
      'Ժամանակավոր երևույթ',
      'Պատահական գործոն',
      'Արտաքին ազդեցություն'
    ],
    correctAnswer: 0,
    explanation: `${topic.title}-ի հիմնական հատկությունը կապված է ${topic.keywords[0]} հետ:`
  })

  // Question 3: Application
  quiz.push({
    question: `Որտե՞ղ է կիրառվում ${topic.title.toLowerCase()}:`,
    options: [
      'Գիտություն և տեխնիկա',
      'Միայն տեսական ուսումնասիրություն',
      'Միայն արվեստ',
      'Չի կիրառվում'
    ],
    correctAnswer: 0,
    explanation: `${topic.title}-ը լայն կիրառություն ունի գիտության և տեխնիկայի բնագավառներում:`
  })

  // Question 4: Related concepts
  quiz.push({
    question: `Ո՞ր հասկացությունն է առնչվում ${topic.title.toLowerCase()}-ին:`,
    options: [
      topic.keywords[1] || topic.keywords[0],
      'Անկախ հասկացություն',
      'Հակադիր երևույթ',
      'Չկապված թեմա'
    ],
    correctAnswer: 0,
    explanation: `${topic.keywords[1] || topic.keywords[0]} հասկացությունը սերտորեն առնչվում է ${topic.title.toLowerCase()}-ին:`
  })

  // Question 5: True/False
  quiz.push({
    question: `Ճի՞շտ է, որ ${topic.title.toLowerCase()} կարևոր է ${subjectId === 'math' ? 'մաթեմատիկայի' : 'ֆիզիկայի'} համար:`,
    options: ['Այո', 'Ոչ', 'Մասամբ', 'Անհայտ'],
    correctAnswer: 0,
    explanation: `${topic.title}-ը հիմնարար հասկացություն է ${subjectId === 'math' ? 'մաթեմատիկայի' : 'ֆիզիկայի'} մեջ:`
  })

  // Question 6: Difficulty-based
  if (topic.difficulty === 'advanced') {
    quiz.push({
      question: `Ինչպե՞ս է ${topic.title.toLowerCase()} կապված ավելի բարդ հասկացությունների հետ:`,
      options: [
        'Հանդիսանում է հիմք ավելի բարդ թեմաների համար',
        'Անկախ է այլ թեմաներից',
        'Հակասում է այլ օրենքների',
        'Չի կապված'
      ],
      correctAnswer: 0,
      explanation: `Առաջադեմ մակարդակում ${topic.title}-ը հիմք է հանդիսանում ավելի բարդ հասկացությունների համար:`
    })
  }

  return quiz
}

function generateFunFact(topic: CurriculumTopic, subjectId: string): string {
  const facts: Record<string, string[]> = {
    math: [
      'Մաթեմատիկան կոչվում է «գիտությունների թագուհի»:',
      'Պյութագորասի թեորեմը հայտնի է ավելի քան 2500 տարի:',
      'Զրոյի հայեցակարգը ստեղծվել է Հնդկաստանում:',
      'Ֆիբոնաչիի թվերը հանդիպում են բնության մեջ:'
    ],
    physics: [
      'Լույսի արագությունը տիեզերքում ամենամեծն է:',
      'Նյուտոնը հայտնաբերել է ձգողականության օրենքը խնձորի անկումից:',
      'Էյնշտեյնի E=mc² բանաձևը փոխել է ֆիզիկան:',
      'Քվանտային ֆիզիկան նկարագրում է մասնիկների տարօրինակ վարքագիծը:'
    ]
  }

  const subjectFacts = facts[subjectId] || facts.math
  return subjectFacts[topic.id % subjectFacts.length]
}

function generateSummary(topic: CurriculumTopic): string {
  return `Այս դասում ուսումնասիրեցինք ${topic.title.toLowerCase()}: ${topic.subtitle.toLowerCase()}: Ծանոթացանք հիմնական հասկացություններին, հատկություններին և կիրառություններին: ${topic.keywords.join(', ')} հասկացությունները կարևոր են հետագա ուսումնասիրությունների համար:`
}

function generateUsefulLinks(subjectId: string): Array<{ title: string; url: string }> {
  const links: Record<string, Array<{ title: string; url: string }>> = {
    math: [
      { title: 'Khan Academy - Mathematics', url: 'https://www.khanacademy.org/math' },
      { title: 'Wolfram MathWorld', url: 'https://mathworld.wolfram.com' }
    ],
    physics: [
      { title: 'HyperPhysics', url: 'http://hyperphysics.phy-astr.gsu.edu' },
      { title: 'The Physics Classroom', url: 'https://www.physicsclassroom.com' }
    ]
  }

  return links[subjectId] || links.math
}

// Generate all lessons for a subject
export function generateSubjectLessons(subjectId: string, count: number = 80): Lesson[] {
  const curriculum = curriculums[subjectId]
  
  if (!curriculum) {
    console.warn(`No curriculum found for subject: ${subjectId}`)
    return []
  }

  const lessons: Lesson[] = []
  const existingTitles = new Set<string>()

  for (let i = 0; i < Math.min(count, curriculum.length); i++) {
    const topic = curriculum[i]
    
    // Check for uniqueness
    if (existingTitles.has(topic.title)) {
      continue
    }
    
    existingTitles.add(topic.title)
    
    const lesson = generateLessonContent(topic, subjectId, i + 1)
    lessons.push(lesson)
  }

  return lessons
}

// Export for use in subjects.ts
export { generateLessonContent }
