import { Lesson, Subject } from '../types'

// ============================================
// LESSON UNIQUENESS SYSTEM
// ============================================

function generateLessonHash(lesson: Lesson): string {
  const content = JSON.stringify({
    title: lesson.title.toLowerCase().trim(),
    subtitle: lesson.subtitle?.toLowerCase().trim() || '',
    intro: lesson.content.intro.toLowerCase().trim(),
    sections: lesson.content.sections.map(s => ({
      heading: s.heading.toLowerCase().trim(),
      body: s.body.toLowerCase().trim().substring(0, 100)
    })),
    quiz: lesson.quiz.map(q => q.question.toLowerCase().trim())
  })
  
  let hash = 0
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return `lesson-${Math.abs(hash).toString(16)}-${Date.now()}`
}

function calculateSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().replace(/\s+/g, '')
  const s2 = str2.toLowerCase().replace(/\s+/g, '')
  
  if (s1 === s2) return 1
  if (s1.length === 0 || s2.length === 0) return 0
  
  const matrix: number[][] = []
  for (let i = 0; i <= s1.length; i++) {
    matrix[i] = [i]
  }
  for (let j = 0; j <= s2.length; j++) {
    matrix[0][j] = j
  }
  
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        )
      }
    }
  }
  
  const maxLen = Math.max(s1.length, s2.length)
  return 1 - matrix[s1.length][s2.length] / maxLen
}

function checkLessonUniqueness(newLesson: Lesson, existingLessons: Lesson[]): boolean {
  const similarityThreshold = 0.85
  
  for (const existing of existingLessons) {
    const titleSim = calculateSimilarity(newLesson.title, existing.title)
    if (titleSim > 0.95) return false
    
    const introSim = calculateSimilarity(newLesson.content.intro, existing.content.intro)
    if (introSim > similarityThreshold) return false
    
    const newSections = newLesson.content.sections.map(s => s.heading + s.body).join(' ')
    const existingSections = existing.content.sections.map(s => s.heading + s.body).join(' ')
    const sectionsSim = calculateSimilarity(newSections, existingSections)
    
    if (sectionsSim > similarityThreshold) return false
  }
  
  return true
}

// ============================================
// SUBJECT-SPECIFIC CURRICULUMS (20-50 CORE SUBJECTS)
// ============================================

interface CurriculumTopic {
  id: number
  title: string
  subtitle: string
  keywords: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
}

const mathCurriculum: CurriculumTopic[] = [
  { id: 1, title: 'Թվեր և թվանշաններ', subtitle: 'Բնական թվերի աշխարհը', keywords: ['թվեր', 'թվանշաններ', 'հաշվել'], difficulty: 'beginner', category: 'basic' },
  { id: 2, title: 'Գումարում', subtitle: 'Թվերի միացումը', keywords: ['գումարում', 'պլյուս', 'գումարելի'], difficulty: 'beginner', category: 'operations' },
  { id: 3, title: 'Հանում', subtitle: 'Թվերի տարբերությունը', keywords: ['հանում', 'մինուս', 'տարբերություն'], difficulty: 'beginner', category: 'operations' },
  { id: 4, title: 'Բազմապատկում', subtitle: 'Կրկնվող գումարում', keywords: ['բազմապատկում', 'արտադրյալ', 'բազմապատկել'], difficulty: 'beginner', category: 'operations' },
  { id: 5, title: 'Բաժանում', subtitle: 'Հավասար մասերի բաժանել', keywords: ['բաժանում', 'քանորդ', 'բաժանել'], difficulty: 'beginner', category: 'operations' },
  { id: 6, title: 'Մնացորդով բաժանում', subtitle: 'Անամբողջ բաժանում', keywords: ['մնացորդ', 'անամբողջ', 'բաժանելի'], difficulty: 'intermediate', category: 'operations' },
  { id: 7, title: 'Կոտորակներ', subtitle: 'Ամբողջի մասերը', keywords: ['կոտորակ', 'համարիչ', 'հայտարար'], difficulty: 'intermediate', category: 'fractions' },
  { id: 8, title: 'Տասնորդական կոտորակներ', subtitle: 'Ստորակետով թվեր', keywords: ['տասնորդական', 'ստորակետ', 'տասնորդ'], difficulty: 'intermediate', category: 'fractions' },
  { id: 9, title: 'Տոկոսներ', subtitle: 'Հարյուրերորդ մասեր', keywords: ['տոկոս', 'հարյուր', 'մաս'], difficulty: 'intermediate', category: 'fractions' },
  { id: 10, title: 'Հարաբերություններ', subtitle: 'Թվերի հարաբերակցություն', keywords: ['հարաբերություն', 'հարաբերակցություն', 'պրոպորցիա'], difficulty: 'intermediate', category: 'ratios' },
  { id: 11, title: 'Պրոպորցիա', subtitle: 'Հավասար հարաբերություններ', keywords: ['պրոպորցիա', 'համեմատություն', 'հավասար'], difficulty: 'intermediate', category: 'ratios' },
  { id: 12, title: 'Բացասական թվեր', subtitle: 'Զրոյից փոքր թվեր', keywords: ['բացասական', 'մինուս', 'կոորդինատ'], difficulty: 'intermediate', category: 'numbers' },
  { id: 13, title: 'Ամբողջ թվեր', subtitle: 'Դրական և բացասական', keywords: ['ամբողջ', 'դրական', 'բացասական'], difficulty: 'intermediate', category: 'numbers' },
  { id: 14, title: 'Ռացիոնալ թվեր', subtitle: 'Կոտորակային թվեր', keywords: ['ռացիոնալ', 'կոտորակ', 'պարբերական'], difficulty: 'advanced', category: 'numbers' },
  { id: 15, title: 'Իրական թվեր', subtitle: 'Թվային ուղիղ', keywords: ['իրական', 'թվային', 'անիռացիոնալ'], difficulty: 'advanced', category: 'numbers' },
  { id: 16, title: 'Աստիճան', subtitle: 'Կրկնվող բազմապատկում', keywords: ['աստիճան', 'բազա', 'ցուցիչ'], difficulty: 'intermediate', category: 'algebra' },
  { id: 17, title: 'Արմատ', subtitle: 'Աստիճանի հակադարձ', keywords: ['արմատ', 'քառակուսի', 'խորանարդ'], difficulty: 'intermediate', category: 'algebra' },
  { id: 18, title: 'Միանդամներ', subtitle: 'Տառային արտահայտություններ', keywords: ['միանդամ', 'գործակից', 'աստիճան'], difficulty: 'intermediate', category: 'algebra' },
  { id: 19, title: 'Բազմանդամներ', subtitle: 'Գումար և տարբերություն', keywords: ['բազմանդամ', 'անդամ', 'նման անդամ'], difficulty: 'intermediate', category: 'algebra' },
  { id: 20, title: 'Բանաձևերի կրճատ բազմապատկում', subtitle: 'Քառակուսիների տարբերություն', keywords: ['բանաձև', 'քառակուսի', 'գումար'], difficulty: 'advanced', category: 'algebra' },
  { id: 21, title: 'Գծային հավասարումներ', subtitle: 'Առաջին աստիճանի հավասարում', keywords: ['հավասարում', 'գծային', 'անհայտ'], difficulty: 'intermediate', category: 'equations' },
  { id: 22, title: 'Քառակուսային հավասարումներ', subtitle: 'Երկրորդ աստիճանի հավասարում', keywords: ['քառակուսային', 'դիսկրիմինանտ', 'արմատ'], difficulty: 'advanced', category: 'equations' },
  { id: 23, title: 'Հավասարումների համակարգեր', subtitle: 'Բազմափոփոխ հավասարումներ', keywords: ['համակարգ', 'փոփոխական', 'լուծում'], difficulty: 'advanced', category: 'equations' },
  { id: 24, title: 'Անհավասարումներ', subtitle: 'Անհավասարության նշաններ', keywords: ['անհավասարում', 'մեծ', 'փոքր'], difficulty: 'advanced', category: 'equations' },
  { id: 25, title: 'Ֆունկցիա', subtitle: 'Կախվածություն', keywords: ['ֆունկցիա', 'արգումենտ', 'արժեք'], difficulty: 'advanced', category: 'functions' },
  { id: 26, title: 'Գծային ֆունկցիա', subtitle: 'Ուղիղ համեմատական', keywords: ['գծային', 'ուղիղ', 'անկյունային'], difficulty: 'advanced', category: 'functions' },
  { id: 27, title: 'Քառակուսային ֆունկցիա', subtitle: 'Պարաբոլ', keywords: ['պարաբոլ', 'գագաթ', 'ճյուղ'], difficulty: 'advanced', category: 'functions' },
  { id: 28, title: 'Հիպերբոլ', subtitle: 'Հակադարձ համեմատական', keywords: ['հիպերբոլ', 'հակադարձ', 'ասիմպտոտ'], difficulty: 'advanced', category: 'functions' },
  { id: 29, title: 'Եռանկյունաչափական ֆունկցիաներ', subtitle: 'Սինուս և կոսինուս', keywords: ['սինուս', 'կոսինուս', 'շրջանագիծ'], difficulty: 'advanced', category: 'trigonometry' },
  { id: 30, title: 'Եռանկյունաչափական նույնություններ', subtitle: 'Բանաձևեր', keywords: ['նույնություն', 'բանաձև', 'ապացույց'], difficulty: 'advanced', category: 'trigonometry' },
  { id: 31, title: 'Կետ և ուղիղ', subtitle: 'Երկրաչափական հիմունքներ', keywords: ['կետ', 'ուղիղ', 'հատված'], difficulty: 'beginner', category: 'geometry' },
  { id: 32, title: 'Անկյուն', subtitle: 'Անկյան տեսակներ', keywords: ['անկյուն', 'սուր', 'բութ'], difficulty: 'beginner', category: 'geometry' },
  { id: 33, title: 'Եռանկյուն', subtitle: 'Եռանկյան տեսակներ', keywords: ['եռանկյուն', 'կողմ', 'անկյուն'], difficulty: 'beginner', category: 'geometry' },
  { id: 34, title: 'Եռանկյունների հավասարություն', subtitle: 'Հավասարության նշաններ', keywords: ['հավասարություն', 'համապատասխան', 'կողմ'], difficulty: 'intermediate', category: 'geometry' },
  { id: 35, title: 'Ուղղանկյուն եռանկյուն', subtitle: 'Պյութագորասի թեորեմ', keywords: ['ուղղանկյուն', 'ներքնաձիգ', 'էջ'], difficulty: 'intermediate', category: 'geometry' },
  { id: 36, title: 'Քառանկյուն', subtitle: 'Քառանկյան տեսակներ', keywords: ['քառանկյուն', 'անկյունագիծ', 'կողմ'], difficulty: 'intermediate', category: 'geometry' },
  { id: 37, title: 'Զուգահեռագիծ', subtitle: 'Զուգահեռ կողմեր', keywords: ['զուգահեռագիծ', 'զուգահեռ', 'անկյուն'], difficulty: 'intermediate', category: 'geometry' },
  { id: 38, title: 'Ուղղանկյուն և շեղանկյուն', subtitle: 'Ուղիղ անկյուններ', keywords: ['ուղղանկյուն', 'շեղանկյուն', 'անկյուն'], difficulty: 'intermediate', category: 'geometry' },
  { id: 39, title: 'Շեղանկյուն', subtitle: 'Հավասար կողմեր', keywords: ['շեղանկյուն', 'անկյունագիծ', 'հավասար'], difficulty: 'intermediate', category: 'geometry' },
  { id: 40, title: 'Տրապեզ', subtitle: 'Զուգահեռ հիմքեր', keywords: ['տրապեզ', 'հիմք', 'միջին գիծ'], difficulty: 'intermediate', category: 'geometry' },
  { id: 41, title: 'Շրջանագիծ', subtitle: 'Շառավիղ և տրամագիծ', keywords: ['շրջանագիծ', 'շառավիղ', 'տրամագիծ'], difficulty: 'intermediate', category: 'geometry' },
  { id: 42, title: 'Շրջանի երկարություն', subtitle: 'Պի թիվ', keywords: ['երկարություն', 'պի', 'բանաձև'], difficulty: 'intermediate', category: 'geometry' },
  { id: 43, title: 'Շրջանի մակերես', subtitle: 'Մակերեսի հաշվարկ', keywords: ['մակերես', 'շրջան', 'բանաձև'], difficulty: 'intermediate', category: 'geometry' },
  { id: 44, title: 'Բազմանկյուն', subtitle: 'Կանոնավոր բազմանկյուն', keywords: ['բազմանկյուն', 'կանոնավոր', 'անկյուն'], difficulty: 'advanced', category: 'geometry' },
  { id: 45, title: 'Պրիզմա', subtitle: 'Ծավալ և մակերես', keywords: ['պրիզմա', 'ծավալ', 'մակերես'], difficulty: 'advanced', category: 'solid' },
  { id: 46, title: 'Բուրգ', subtitle: 'Բուրգի ծավալ', keywords: ['բուրգ', 'գագաթ', 'հիմք'], difficulty: 'advanced', category: 'solid' },
  { id: 47, title: 'Գունդ', subtitle: 'Գնդի ծավալ և մակերես', keywords: ['գունդ', 'ծավալ', 'մակերես'], difficulty: 'advanced', category: 'solid' },
  { id: 48, title: 'Գլան', subtitle: 'Գլանի մակերես', keywords: ['գլան', 'առանցք', 'հատույթ'], difficulty: 'advanced', category: 'solid' },
  { id: 49, title: 'Կոն', subtitle: 'Կոնի ծավալ', keywords: ['կոն', 'սուր', 'հատույթ'], difficulty: 'advanced', category: 'solid' },
  { id: 50, title: 'Վեկտոր', subtitle: 'Ուղղորդված հատված', keywords: ['վեկտոր', 'ուղղություն', 'երկարություն'], difficulty: 'advanced', category: 'vectors' },
  { id: 51, title: 'Վեկտորների գումար', subtitle: 'Եռանկյան կանոն', keywords: ['գումար', 'եռանկյուն', 'զուգահեռագիծ'], difficulty: 'advanced', category: 'vectors' },
  { id: 52, title: 'Վեկտորների սկալյար արտադրյալ', subtitle: 'Թվային արտադրյալ', keywords: ['սկալյար', 'արտադրյալ', 'կոսինուս'], difficulty: 'advanced', category: 'vectors' },
  { id: 53, title: 'Կոորդինատներ', subtitle: 'Կոորդինատային համակարգ', keywords: ['կոորդինատ', 'առանցք', 'կետ'], difficulty: 'beginner', category: 'coordinates' },
  { id: 54, title: 'Կետի հեռավորություն', subtitle: 'Հեռավորության բանաձև', keywords: ['հեռավորություն', 'կետ', 'բանաձև'], difficulty: 'intermediate', category: 'coordinates' },
  { id: 55, title: 'Ուղղի հավասարում', subtitle: 'Կոորդինատային հարթություն', keywords: ['ուղիղ', 'հավասարում', 'հարթություն'], difficulty: 'advanced', category: 'coordinates' },
  { id: 56, title: 'Պարամետրով հավասարումներ', subtitle: 'Տառային պարամետր', keywords: ['պարամետր', 'տառ', 'լուծում'], difficulty: 'advanced', category: 'advanced' },
  { id: 57, title: 'Մոդուլով հավասարումներ', subtitle: 'Բացարձակ արժեք', keywords: ['մոդուլ', 'բացարձակ', 'արժեք'], difficulty: 'advanced', category: 'advanced' },
  { id: 58, title: 'Իռացիոնալ հավասարումներ', subtitle: 'Արմատական հավասարում', keywords: ['իռացիոնալ', 'արմատ', 'հավասարում'], difficulty: 'advanced', category: 'advanced' },
  { id: 59, title: 'Ցուցչային հավասարումներ', subtitle: 'Աստիճանով հավասարում', keywords: ['ցուցչային', 'աստիճան', 'հիմք'], difficulty: 'advanced', category: 'advanced' },
  { id: 60, title: 'Լոգարիթմական հավասարումներ', subtitle: 'Լոգարիթմի սահմանում', keywords: ['լոգարիթմ', 'հիմք', 'աստիճան'], difficulty: 'advanced', category: 'advanced' },
  { id: 61, title: 'Թվաբանական պրոգրեսիա', subtitle: 'Հաստատուն տարբերություն', keywords: ['պրոգրեսիա', 'տարբերություն', 'անդամ'], difficulty: 'advanced', category: 'sequences' },
  { id: 62, title: 'Երկրաչափական պրոգրեսիա', subtitle: 'Հաստատուն հարաբերություն', keywords: ['պրոգրեսիա', 'հարաբերություն', 'անդամ'], difficulty: 'advanced', category: 'sequences' },
  { id: 63, title: 'Սահման', subtitle: 'Անվերջության սահման', keywords: ['սահման', 'անվերջ', 'միտում'], difficulty: 'advanced', category: 'calculus' },
  { id: 64, title: 'Ածանցյալ', subtitle: 'Փոփոխման արագություն', keywords: ['ածանցյալ', 'առաջնային', 'արագություն'], difficulty: 'advanced', category: 'calculus' },
  { id: 65, title: 'Ինտեգրալ', subtitle: 'Մակերեսի հաշվարկ', keywords: ['ինտեգրալ', 'պարզ', 'մակերես'], difficulty: 'advanced', category: 'calculus' },
  { id: 66, title: 'Կոմբինատորիկա', subtitle: 'Համակցություններ', keywords: ['կոմբինատորիկա', 'տեղափոխություն', 'համակցություն'], difficulty: 'advanced', category: 'combinatorics' },
  { id: 67, title: 'Տեղափոխություն', subtitle: 'Տարրերի դասավորություն', keywords: ['տեղափոխություն', 'դասավորություն', 'ֆակտորիալ'], difficulty: 'advanced', category: 'combinatorics' },
  { id: 68, title: 'Տեղադրություն', subtitle: 'k տարր n-ից', keywords: ['տեղադրություն', 'կարգ', 'ընտրություն'], difficulty: 'advanced', category: 'combinatorics' },
  { id: 69, title: 'Համակցություն', subtitle: 'Անկախ կարգից', keywords: ['համակցություն', 'անկախ', 'կարգ'], difficulty: 'advanced', category: 'combinatorics' },
  { id: 70, title: 'Հավանականություն', subtitle: 'Պատահական իրադարձություն', keywords: ['հավանականություն', 'պատահական', 'իրադարձություն'], difficulty: 'advanced', category: 'probability' },
  { id: 71, title: 'Վիճակագրություն', subtitle: 'Տվյալների վերլուծություն', keywords: ['վիճակագրություն', 'տվյալ', 'միջին'], difficulty: 'advanced', category: 'statistics' },
  { id: 72, title: 'Միջին թվաբանական', subtitle: 'Միջին արժեք', keywords: ['միջին', 'թվաբանական', 'գումար'], difficulty: 'beginner', category: 'statistics' },
  { id: 73, title: 'Մոդա և մեդիանա', subtitle: 'Կենտրոնական միտում', keywords: ['մոդա', 'մեդիանա', 'հաճախական'], difficulty: 'intermediate', category: 'statistics' },
  { id: 74, title: 'Դիսպերսիա', subtitle: 'Տարածման չափ', keywords: ['դիսպերսիա', 'շեղում', 'քառակուսի'], difficulty: 'advanced', category: 'statistics' },
  { id: 75, title: 'Ստանդարտ շեղում', subtitle: 'Տարածման ցուցանիշ', keywords: ['շեղում', 'ստանդարտ', 'արմատ'], difficulty: 'advanced', category: 'statistics' },
  { id: 76, title: 'Գրաֆիկներ', subtitle: 'Ֆունկցիաների գրաֆիկ', keywords: ['գրաֆիկ', 'կետ', 'կոր'], difficulty: 'intermediate', category: 'visualization' },
  { id: 77, title: 'Դիագրամներ', subtitle: 'Տվյալների պատկեր', keywords: ['դիագրամ', 'սյունակ', 'շրջան'], difficulty: 'beginner', category: 'visualization' },
  { id: 78, title: 'Աղյուսակներ', subtitle: 'Տվյալների կազմակերպում', keywords: ['աղյուսակ', 'տվյալ', 'դասակարգում'], difficulty: 'beginner', category: 'visualization' },
  { id: 79, title: 'Օպտիմալացում', subtitle: 'Առավելագույն և նվազագույն', keywords: ['օպտիմալ', 'առավելագույն', 'նվազագույն'], difficulty: 'advanced', category: 'optimization' },
  { id: 80, title: 'Մաթեմատիկական մոդելավորում', subtitle: 'Խնդիրների լուծում', keywords: ['մոդել', 'խնդիր', 'լուծում'], difficulty: 'advanced', category: 'modeling' }
]

const physicsCurriculum: CurriculumTopic[] = [
  { id: 1, title: 'Ֆիզիկան որպես գիտություն', subtitle: 'Բնության մասին գիտություն', keywords: ['ֆիզիկա', 'բնություն', 'օրենք'], difficulty: 'beginner', category: 'intro' },
  { id: 2, title: 'Չափումներ և միավորներ', subtitle: 'SI համակարգ', keywords: ['չափում', 'միավոր', 'SI'], difficulty: 'beginner', category: 'basics' },
  { id: 3, title: 'Նյութ և դաշտ', subtitle: 'Ֆիզիկական մարմին', keywords: ['նյութ', 'դաշտ', 'մարմին'], difficulty: 'beginner', category: 'basics' },
  { id: 4, title: 'Մեխանիկական շարժում', subtitle: 'Դիրքի փոփոխություն', keywords: ['շարժում', 'հետագիծ', 'տեղափոխություն'], difficulty: 'beginner', category: 'mechanics' },
  { id: 5, title: 'Հաշվարկման մարմին', subtitle: 'Հաշվարկման համակարգ', keywords: ['հաշվարկ', 'մարմին', 'համակարգ'], difficulty: 'beginner', category: 'mechanics' },
  { id: 6, title: 'Ուղղագիծ հավասարաչափ շարժում', subtitle: 'Հաստատուն արագություն', keywords: ['ուղղագիծ', 'հավասարաչափ', 'արագություն'], difficulty: 'beginner', category: 'mechanics' },
  { id: 7, title: 'Արագություն', subtitle: 'Տեղափոխության արագություն', keywords: ['արագություն', 'վեկտոր', 'մոդուլ'], difficulty: 'beginner', category: 'mechanics' },
  { id: 8, title: 'Ուղղագիծ հավասարաչափ փոփոխական շարժում', subtitle: 'Արագացում', keywords: ['արագացում', 'փոփոխական', 'արագություն'], difficulty: 'intermediate', category: 'mechanics' },
  { id: 9, title: 'Ազատ անկում', subtitle: 'Ծանրության ուժ', keywords: ['անկում', 'ծանրություն', 'g'], difficulty: 'intermediate', category: 'mechanics' },
  { id: 10, title: 'Շարժման գրաֆիկներ', subtitle: 'Արագության և ճանապարհի գրաֆիկ', keywords: ['գրաֆիկ', 'արագություն', 'ճանապարհ'], difficulty: 'intermediate', category: 'mechanics' },
  { id: 11, title: 'Նյուտոնի առաջին օրենք', subtitle: 'Իներցիայի օրենք', keywords: ['իներցիա', 'Նյուտոն', 'ուժ'], difficulty: 'intermediate', category: 'dynamics' },
  { id: 12, title: 'Նյուտոնի երկրորդ օրենք', subtitle: 'Ուժ և արագացում', keywords: ['ուժ', 'արագացում', 'զանգված'], difficulty: 'intermediate', category: 'dynamics' },
  { id: 13, title: 'Նյուտոնի երրորդ օրենք', subtitle: 'Ազդեցություն և հակազդեցություն', keywords: ['ազդեցություն', 'հակազդեցություն', 'զույգ'], difficulty: 'intermediate', category: 'dynamics' },
  { id: 14, title: 'Ծանրության ուժ', subtitle: 'Ձգողականություն', keywords: ['ծանրություն', 'ձգողական', 'm'], difficulty: 'intermediate', category: 'forces' },
  { id: 15, title: 'Առաձգականության ուժ', subtitle: 'Հուկի օրենք', keywords: ['առաձգական', 'Հուկ', 'դեֆորմացիա'], difficulty: 'intermediate', category: 'forces' },
  { id: 16, title: 'Շփման ուժ', subtitle: 'Շփում և դիմադրություն', keywords: ['շփում', 'դիմադրություն', 'սահք'], difficulty: 'intermediate', category: 'forces' },
  { id: 17, title: 'Մարմնի կշիռ', subtitle: 'Կշիռ և զանգված', keywords: ['կշիռ', 'զանգված', 'տարբերություն'], difficulty: 'intermediate', category: 'forces' },
  { id: 18, title: 'Ազատ անկում և նետում', subtitle: 'Նետում ուղղահայաց', keywords: ['նետում', 'ուղղահայաց', 'բարձրություն'], difficulty: 'intermediate', category: 'mechanics' },
  { id: 19, title: 'Շրջանագծային շարժում', subtitle: 'Կենտրոնաձիգ արագացում', keywords: ['շրջանագիծ', 'կենտրոնաձիգ', 'պարբերություն'], difficulty: 'advanced', category: 'mechanics' },
  { id: 20, title: 'Իմպուլս', subtitle: 'Շարժման քանակ', keywords: ['իմպուլս', 'քանակ', 'p'], difficulty: 'advanced', category: 'conservation' },
  { id: 21, title: 'Իմպուլսի պահպանման օրենք', subtitle: 'Փակ համակարգ', keywords: ['պահպանում', 'փակ', 'համակարգ'], difficulty: 'advanced', category: 'conservation' },
  { id: 22, title: 'Ռեակտիվ շարժում', subtitle: 'Հրթիռներ', keywords: ['ռեակտիվ', 'հրթիռ', 'գազ'], difficulty: 'advanced', category: 'mechanics' },
  { id: 23, title: 'Մեխանիկական աշխատանք', subtitle: 'Ուժ և տեղափոխություն', keywords: ['աշխատանք', 'ուժ', 'A'], difficulty: 'intermediate', category: 'energy' },
  { id: 24, title: 'Հզորություն', subtitle: 'Աշխատանքի արագություն', keywords: ['հզորություն', 'ժամանակ', 'N'], difficulty: 'intermediate', category: 'energy' },
  { id: 25, title: 'Կինետիկ էներգիա', subtitle: 'Շարժման էներգիա', keywords: ['կինետիկ', 'էներգիա', 'Ek'], difficulty: 'advanced', category: 'energy' },
  { id: 26, title: 'Պոտենցիալ էներգիա', subtitle: 'Դիրքի էներգիա', keywords: ['պոտենցիալ', 'դիրք', 'Ep'], difficulty: 'advanced', category: 'energy' },
  { id: 27, title: 'Էներգիայի պահպանման օրենք', subtitle: 'Լրիվ մեխանիկական էներգիա', keywords: ['պահպանում', 'լրիվ', 'էներգիա'], difficulty: 'advanced', category: 'energy' },
  { id: 28, title: 'Ձայն', subtitle: 'Ձայնային ալիքներ', keywords: ['ձայն', 'ալիք', 'հաճախություն'], difficulty: 'intermediate', category: 'waves' },
  { id: 29, title: 'Ձայնի արագություն', subtitle: 'Միջավայրում տարածում', keywords: ['արագություն', 'միջավայր', 'տարածում'], difficulty: 'intermediate', category: 'waves' },
  { id: 30, title: 'Ձայնի բարձրություն և ուժգնություն', subtitle: 'Ձայնի բնութագրեր', keywords: ['բարձրություն', 'ուժգնություն', 'տոն'], difficulty: 'intermediate', category: 'waves' },
  { id: 31, title: 'Ջերմային շարժում', subtitle: 'Մոլեկուլների շարժում', keywords: ['ջերմային', 'մոլեկուլ', 'ջերմաստիճան'], difficulty: 'beginner', category: 'thermo' },
  { id: 32, title: 'Ջերմաստիճան', subtitle: 'Ջերմային վիճակ', keywords: ['ջերմաստիճան', 'Celsius', 'Kelvin'], difficulty: 'beginner', category: 'thermo' },
  { id: 33, title: 'Ջերմահաղորդականություն', subtitle: 'Ջերմության փոխանցում', keywords: ['ջերմահաղորդ', 'փոխանցում', 'հաղորդիչ'], difficulty: 'intermediate', category: 'thermo' },
  { id: 34, title: 'Ջերմաճառագայթում', subtitle: 'Էլեկտրամագնիսական ճառագայթում', keywords: ['ճառագայթ', 'էլեկտրամագնիսական', 'ինֆրակարմիր'], difficulty: 'intermediate', category: 'thermo' },
  { id: 35, title: 'Կոնվեկցիա', subtitle: 'Հեղուկների և գազերի շարժում', keywords: ['կոնվեկցիա', 'հոսք', 'խտություն'], difficulty: 'intermediate', category: 'thermo' },
  { id: 36, title: 'Նյութի վիճակներ', subtitle: 'Պինդ, հեղուկ, գազ', keywords: ['վիճակ', 'պինդ', 'հեղուկ', 'գազ'], difficulty: 'beginner', category: 'thermo' },
  { id: 37, title: 'Հալում և պնդացում', subtitle: 'Ֆազային անցումներ', keywords: ['հալում', 'պնդացում', 'ջերմաստիճան'], difficulty: 'intermediate', category: 'thermo' },
  { id: 38, title: 'Գոլորշիացում և խտացում', subtitle: 'Հեղուկից գազ', keywords: ['գոլորշի', 'խտացում', 'եռման'], difficulty: 'intermediate', category: 'thermo' },
  { id: 39, title: 'Խոնավություն', subtitle: 'Օդի խոնավություն', keywords: ['խոնավություն', 'հարաբերական', 'ցող'], difficulty: 'intermediate', category: 'thermo' },
  { id: 40, title: 'Իդեալական գազ', subtitle: 'Մոլեկուլային-կինետիկ տեսություն', keywords: ['իդեալական', 'գազ', 'MKT'], difficulty: 'advanced', category: 'thermo' },
  { id: 41, title: 'Գազերի հիմնական հավասարում', subtitle: 'P = nkT', keywords: ['հավասարում', 'ճնշում', 'կոնցենտրացիա'], difficulty: 'advanced', category: 'thermo' },
  { id: 42, title: 'Իզոպրոցեսներ', subtitle: 'Հաստատուն պարամետր', keywords: ['իզոպրոցես', 'հաստատուն', 'պարամետր'], difficulty: 'advanced', category: 'thermo' },
  { id: 43, title: 'Էլեկտրական լիցք', subtitle: 'Դրական և բացասական', keywords: ['լիցք', 'դրական', 'բացասական'], difficulty: 'beginner', category: 'electricity' },
  { id: 44, title: 'Էլեկտրական դաշտ', subtitle: 'Լիցքավորված մարմինների դաշտ', keywords: ['դաշտ', 'լիցք', 'ուժագիծ'], difficulty: 'intermediate', category: 'electricity' },
  { id: 45, title: 'Կուլոնի օրենք', subtitle: 'Լիցքերի փոխազդեցություն', keywords: ['Կուլոն', 'փոխազդեցություն', 'F'], difficulty: 'intermediate', category: 'electricity' },
  { id: 46, title: 'Էլեկտրական հոսանք', subtitle: 'Լիցքերի ուղղորդված շարժում', keywords: ['հոսանք', 'լիցք', 'I'], difficulty: 'beginner', category: 'electricity' },
  { id: 47, title: 'Հոսանքի ուժ', subtitle: 'Լիցքի քանակ ժամանակի միավորում', keywords: ['հոսանք', 'ուժ', 'ամպեր'], difficulty: 'beginner', category: 'electricity' },
  { id: 48, title: 'Լարում', subtitle: 'Էլեկտրական պոտենցիալ', keywords: ['լարում', 'պոտենցիալ', 'U'], difficulty: 'intermediate', category: 'electricity' },
  { id: 49, title: 'Դիմադրություն', subtitle: 'Հոսանքի դիմադրություն', keywords: ['դիմադրություն', 'R', 'Ohm'], difficulty: 'intermediate', category: 'electricity' },
  { id: 50, title: 'Օհմի օրենք', subtitle: 'I = U/R', keywords: ['Օհմ', 'օրենք', 'հոսանք'], difficulty: 'intermediate', category: 'electricity' },
  { id: 51, title: 'Հաջորդական միացում', subtitle: 'Հոսանքի աղբյուրներ', keywords: ['հաջորդական', 'միացում', 'շղթա'], difficulty: 'intermediate', category: 'circuits' },
  { id: 52, title: 'Զուգահեռ միացում', subtitle: 'Ճյուղավորված շղթա', keywords: ['զուգահեռ', 'ճյուղ', 'հանգույց'], difficulty: 'intermediate', category: 'circuits' },
  { id: 53, title: 'Էլեկտրական աշխատանք', subtitle: 'Հոսանքի աշխատանք', keywords: ['աշխատանք', 'հոսանք', 'A'], difficulty: 'intermediate', category: 'electricity' },
  { id: 54, title: 'Ջոուլ-Լենցի օրենք', subtitle: 'Ջերմաքանակ', keywords: ['Ջոուլ', 'Լենց', 'Q'], difficulty: 'intermediate', category: 'electricity' },
  { id: 55, title: 'Մագնիսական դաշտ', subtitle: 'Մագնիս և դաշտ', keywords: ['մագնիս', 'դաշտ', 'բևեռ'], difficulty: 'beginner', category: 'magnetism' },
  { id: 56, title: 'Մագնիսական ինդուկցիա', subtitle: 'B վեկտոր', keywords: ['ինդուկցիա', 'B', 'գիծ'], difficulty: 'intermediate', category: 'magnetism' },
  { id: 57, title: 'Ամպերի ուժ', subtitle: 'Հոսանքով հաղորդիչ', keywords: ['Ամպեր', 'ուժ', 'հաղորդիչ'], difficulty: 'advanced', category: 'magnetism' },
  { id: 58, title: 'Լորենցի ուժ', subtitle: 'Լիցքավորված մասնիկ', keywords: ['Լորենց', 'մասնիկ', 'արագություն'], difficulty: 'advanced', category: 'magnetism' },
  { id: 59, title: 'Էլեկտրամագնիսական ինդուկցիա', subtitle: 'Ֆարադեյի օրենք', keywords: ['ինդուկցիա', 'Ֆարադեյ', 'հոսք'], difficulty: 'advanced', category: 'electromagnetism' },
  { id: 60, title: 'Լենցի կանոն', subtitle: 'Ինդուկցիոն հոսանքի ուղղություն', keywords: ['Լենց', 'կանոն', 'ուղղություն'], difficulty: 'advanced', category: 'electromagnetism' },
  { id: 61, title: 'Ինդուկտիվություն', subtitle: 'Ինքնաինդուկցիա', keywords: ['ինդուկտիվ', 'ինքնաինդուկցիա', 'L'], difficulty: 'advanced', category: 'electromagnetism' },
  { id: 62, title: 'Էլեկտրամագնիսական ալիքներ', subtitle: 'Ալիքների տարածում', keywords: ['ալիք', 'էլեկտրամագնիսական', 'c'], difficulty: 'advanced', category: 'waves' },
  { id: 63, title: 'Լույս', subtitle: 'Լույսի բնույթ', keywords: ['լույս', 'ֆոտոն', 'ալիք'], difficulty: 'intermediate', category: 'optics' },
  { id: 64, title: 'Լույսի արագություն', subtitle: 'c = 300000 կմ/վ', keywords: ['արագություն', 'լույս', 'c'], difficulty: 'beginner', category: 'optics' },
  { id: 65, title: 'Անդրադարձում', subtitle: 'Անդրադարձման օրենք', keywords: ['անդրադարձ', 'անկյուն', 'հայելի'], difficulty: 'intermediate', category: 'optics' },
  { id: 66, title: 'Բեկում', subtitle: 'Բեկման օրենք', keywords: ['բեկում', 'Snell', 'ցուցիչ'], difficulty: 'intermediate', category: 'optics' },
  { id: 67, title: 'Ոսպնյակ', subtitle: 'Հավաքող և ցրող', keywords: ['ոսպնյակ', 'հավաքող', 'ցրող'], difficulty: 'intermediate', category: 'optics' },
  { id: 68, title: 'Օպտիկական ուժ', subtitle: 'D = 1/F', keywords: ['օպտիկական', 'ուժ', 'D'], difficulty: 'intermediate', category: 'optics' },
  { id: 69, title: 'Աչք և տեսողություն', subtitle: 'Տեսողական համակարգ', keywords: ['աչք', 'տեսողություն', 'ցանցաթաղանթ'], difficulty: 'beginner', category: 'optics' },
  { id: 70, title: 'Դիսպերսիա', subtitle: 'Լույսի քայքայում', keywords: ['դիսպերսիա', 'պրիզմա', 'սպեկտր'], difficulty: 'advanced', category: 'optics' },
  { id: 71, title: 'Ինտերֆերենցիա', subtitle: 'Ալիքների գումարում', keywords: ['ինտերֆերենցիա', 'գումարում', 'մաքսիմում'], difficulty: 'advanced', category: 'optics' },
  { id: 72, title: 'Դիֆրակցիա', subtitle: 'Ալիքների շրջանցում', keywords: ['դիֆրակցիա', 'շրջանցում', 'ճեղք'], difficulty: 'advanced', category: 'optics' },
  { id: 73, title: 'Քվանտային ֆիզիկա', subtitle: 'Լույսի քվանտային բնույթ', keywords: ['քվանտ', 'ֆոտոն', 'էներգիա'], difficulty: 'advanced', category: 'quantum' },
  { id: 74, title: 'Ֆոտոէֆեկտ', subtitle: 'Լույսից էլեկտրոններ', keywords: ['ֆոտոէֆեկտ', 'էլեկտրոն', 'Այնշտայն'], difficulty: 'advanced', category: 'quantum' },
  { id: 75, title: 'Ատոմի կառուցվածք', subtitle: 'Ռեզերֆորդի մոդել', keywords: ['ատոմ', 'միջուկ', 'էլեկտրոն'], difficulty: 'intermediate', category: 'nuclear' },
  { id: 76, title: 'Ատոմի մոլորակային մոդել', subtitle: 'Բորի տեսություն', keywords: ['մոլորակային', 'Բոր', 'ուղեծիր'], difficulty: 'advanced', category: 'nuclear' },
  { id: 77, title: 'Ռադիոակտիվություն', subtitle: 'Միջուկի քայքայում', keywords: ['ռադիոակտիվ', 'միջուկ', 'քայքայում'], difficulty: 'advanced', category: 'nuclear' },
  { id: 78, title: 'Ալֆա, բետա, գամմա ճառագայթում', subtitle: 'Ճառագայթման տեսակներ', keywords: ['ալֆա', 'բետա', 'գամմա'], difficulty: 'advanced', category: 'nuclear' },
  { id: 79, title: 'Միջուկային ռեակցիաներ', subtitle: 'Միջուկի փոխակերպում', keywords: ['միջուկային', 'ռեակցիա', 'էներգիա'], difficulty: 'advanced', category: 'nuclear' },
  { id: 80, title: 'Տիեզերքի ֆիզիկա', subtitle: 'Աստղեր և գալակտիկաներ', keywords: ['տիեզերք', 'աստղ', 'գալակտիկա'], difficulty: 'advanced', category: 'astrophysics' }
]

// Export curriculum data
export const curriculums: Record<string, CurriculumTopic[]> = {
  math: mathCurriculum,
  physics: physicsCurriculum
}

export { mathCurriculum, physicsCurriculum }
