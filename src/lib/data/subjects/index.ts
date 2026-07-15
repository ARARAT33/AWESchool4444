import { Subject, Lesson } from '../types'
import { mathLessons } from '../math-lessons'
import { physicsLessons } from './physics'
import { chemistryLessons } from './chemistry'
import { biologyLessons } from './biology'
import { historyLessons } from './history'
import { geographyLessons } from './geography'
import { armenianLessons } from './armenian'
import { russianLessons } from './russian'
import { englishLessons } from './english'
import { informaticsLessons } from './informatics'
import { astronomyLessons } from './astronomy'
import { artHistoryLessons } from './art-history'
import { economicsLessons } from './economics'
import { psychologyLessons } from './psychology'
import { sociologyLessons } from './sociology'
import { literatureLessons } from './literature'
import { musicLessons } from './music'
import { physicalEducationLessons } from './physical-education'
import { technologyLessons } from './technology'
import { ecologyLessons } from './ecology'
import { philosophyLessons } from './philosophy'
import { lawLessons } from './law'
import { politicalScienceLessons } from './political-science'

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Մաթեմատիկա',
    description: 'Թվեր, հավասարումներ, երկրաչափություն և ավելին',
    icon: '📐',
    color: 'blue',
    category: 'core',
    tags: ['թվեր', 'հանրահաշիվ', 'երկրաչափություն'],
    difficulty: 'mixed',
    lessons: mathLessons,
  },
  {
    id: 'physics',
    name: 'Ֆիզիկա',
    description: 'Բնության օրենքներ և երևույթներ',
    icon: '⚡',
    color: 'purple',
    category: 'science',
    tags: ['մեխանիկա', 'էլեկտրականություն', 'օպտիկա'],
    difficulty: 'mixed',
    lessons: physicsLessons,
  },
  {
    id: 'chemistry',
    name: 'Քիմիա',
    description: 'Նյութեր, ռեակցիաներ և մոլեկուլներ',
    icon: '🧪',
    color: 'green',
    category: 'science',
    tags: ['օրգանական', 'անօրգանական', 'ռեակցիաներ'],
    difficulty: 'mixed',
    lessons: chemistryLessons,
  },
  {
    id: 'biology',
    name: 'Կենսաբանություն',
    description: 'Կենդանի օրգանիզմներ և էկոհամակարգեր',
    icon: '🧬',
    color: 'emerald',
    category: 'science',
    tags: ['բջիջ', 'գենետիկա', 'էկոլոգիա'],
    difficulty: 'mixed',
    lessons: biologyLessons,
  },
  {
    id: 'history',
    name: 'Պատմություն',
    description: 'Անցյալի իրադարձություններ և քաղաքակրթություններ',
    icon: '📜',
    color: 'amber',
    category: 'core',
    tags: ['Հայաստան', 'համաշխարհային', 'միջնադար'],
    difficulty: 'mixed',
    lessons: historyLessons,
  },
  {
    id: 'geography',
    name: 'Աշխարհագրություն',
    description: 'Երկիր, մայրցամաքներ և բնություն',
    icon: '🌍',
    color: 'cyan',
    category: 'core',
    tags: ['քարտեզ', 'կլիմա', 'բնակչություն'],
    difficulty: 'mixed',
    lessons: geographyLessons,
  },
  {
    id: 'armenian',
    name: 'Հայոց լեզու',
    description: 'Քերականություն, ուղղագրություն և խոսքի մշակույթ',
    icon: '📖',
    color: 'orange',
    category: 'language',
    tags: ['քերականություն', 'ուղղագրություն', 'խոսք'],
    difficulty: 'mixed',
    lessons: armenianLessons,
  },
  {
    id: 'russian',
    name: 'Ռուսաց լեզու',
    description: 'Ռուսերենի քերականություն և խոսք',
    icon: '🇷🇺',
    color: 'red',
    category: 'language',
    tags: ['грамматика', 'лексика', 'говорение'],
    difficulty: 'mixed',
    lessons: russianLessons,
  },
  {
    id: 'english',
    name: 'Անգլերեն',
    description: 'Անգլերենի քերականություն և հաղորդակցություն',
    icon: '🇬🇧',
    color: 'indigo',
    category: 'language',
    tags: ['grammar', 'vocabulary', 'speaking'],
    difficulty: 'mixed',
    lessons: englishLessons,
  },
  {
    id: 'informatics',
    name: 'Ինֆորմատիկա',
    description: 'Համակարգիչներ, ծրագրավորում և տեխնոլոգիաներ',
    icon: '💻',
    color: 'sky',
    category: 'computer',
    tags: ['Python', 'algorithms', 'data'],
    difficulty: 'mixed',
    lessons: informaticsLessons,
  },
  {
    id: 'astronomy',
    name: 'Աստղագիտություն',
    description: 'Տիեզերք, մոլորակներ և աստղեր',
    icon: '🌟',
    color: 'violet',
    category: 'science',
    tags: ['մոլորակներ', 'աստղեր', 'գալակտիկա'],
    difficulty: 'intermediate',
    lessons: astronomyLessons,
  },
  {
    id: 'art-history',
    name: 'Արվեստի պատմություն',
    description: 'Գեղանկարչություն, քանդակագործություն և ճարտարապետություն',
    icon: '🎨',
    color: 'pink',
    category: 'art',
    tags: ['գեղանկար', 'քանդակ', 'ճարտարապետություն'],
    difficulty: 'beginner',
    lessons: artHistoryLessons,
  },
  {
    id: 'economics',
    name: 'Տնտեսագիտություն',
    description: 'Շուկա, ֆինանսներ և տնտեսական օրենքներ',
    icon: '📈',
    color: 'lime',
    category: 'business',
    tags: ['միկրո', 'մակրո', ֆինանսներ],
    difficulty: 'intermediate',
    lessons: economicsLessons,
  },
  {
    id: 'psychology',
    name: 'Հոգեբանություն',
    description: 'Մարդու հոգեկան աշխարհ և վարքագիծ',
    icon: '🧠',
    color: 'teal',
    category: 'advanced',
    tags: ['հույզեր', 'մոտիվացիա', 'զարգացում'],
    difficulty: 'intermediate',
    lessons: psychologyLessons,
  },
  {
    id: 'sociology',
    name: 'Սոցիոլոգիա',
    description: 'Հասարակություն և սոցիալական հարաբերություններ',
    icon: '👥',
    color: 'stone',
    category: 'advanced',
    tags: ['հասարակություն', 'խմբեր', 'ինստիտուտներ'],
    difficulty: 'intermediate',
    lessons: sociologyLessons,
  },
  {
    id: 'literature',
    name: 'Գրականություն',
    description: 'Հայ և համաշխարհային գրականության գլուխգործոցներ',
    icon: '📚',
    color: 'rose',
    category: 'language',
    tags: ['պոեզիա', 'արձակ', 'դրամա'],
    difficulty: 'mixed',
    lessons: literatureLessons,
  },
  {
    id: 'music',
    name: 'Երաժշտություն',
    description: 'Երաժշտության տեսություն և պատմություն',
    icon: '🎵',
    color: 'fuchsia',
    category: 'art',
    tags: ['տեսություն', 'պատմություն', 'գործիքներ'],
    difficulty: 'beginner',
    lessons: musicLessons,
  },
  {
    id: 'physical-education',
    name: 'Ֆիզկուլտուրա',
    description: 'Սպորտ և առողջ ապրելակերպ',
    icon: '⚽',
    color: 'yellow',
    category: 'core',
    tags: ['սպորտ', 'առողջություն', 'վարժություններ'],
    difficulty: 'beginner',
    lessons: physicalEducationLessons,
  },
  {
    id: 'technology',
    name: 'Տեխնոլոգիա',
    description: 'Տեխնիկա, մեխանիզմներ և արտադրություն',
    icon: '⚙️',
    color: 'zinc',
    category: 'computer',
    tags: ['մեխանիզմներ', 'արտադրություն', 'դիզայն'],
    difficulty: 'beginner',
    lessons: technologyLessons,
  },
  {
    id: 'ecology',
    name: 'Էկոլոգիա',
    description: 'Բնապահպանություն և կայուն զարգացում',
    icon: '🌱',
    color: 'green',
    category: 'science',
    tags: ['բնություն', 'պահպանություն', 'կայունություն'],
    difficulty: 'intermediate',
    lessons: ecologyLessons,
  },
]

export function getSubject(subjectId: string): Subject | undefined {
  return subjects.find(s => s.id === subjectId)
}

export function getLesson(subjectId: string, lessonId: string): Lesson | undefined {
  const subject = getSubject(subjectId)
  if (!subject) return undefined
  return subject.lessons.find(l => l.id === lessonId)
}

export function searchLessons(query: string): { subjectId: string; lesson: Lesson }[] {
  const results: { subjectId: string; lesson: Lesson }[] = []
  const lowerQuery = query.toLowerCase()
  
  for (const subject of subjects) {
    for (const lesson of subject.lessons) {
      if (
        lesson.title.toLowerCase().includes(lowerQuery) ||
        lesson.content.toLowerCase().includes(lowerQuery)
      ) {
        results.push({ subjectId: subject.id, lesson })
      }
    }
  }
  
  return results
}
