/**
 * Math Curriculum - Մաթեմատիկայի առանձին curriculum
 * Պարունակում է միայն մաթեմատիկային վերաբերող թեմաներ
 */

export interface MathTopic {
  id: string
  title: string
  subtitle: string
  category: 'arithmetic' | 'algebra' | 'geometry' | 'trigonometry' | 'calculus' | 'statistics' | 'logic'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  keywords: string[]
}

export const mathTopics: MathTopic[] = [
  // === ՀԱՆՐԱՀԱՇԻՎ և ԹՎԱԲԱՆՈՒԹՅՈՒՆ ===
  { id: 'math-arith-1', title: 'Բնական թվեր և թվանշաններ', subtitle: 'Թվերի հիմունքները', category: 'arithmetic', difficulty: 'beginner', keywords: ['թվեր', 'թվանշան', 'հաշվարկ'] },
  { id: 'math-arith-2', title: 'Գումարում և հանում', subtitle: 'Հիմնական գործողություններ', category: 'arithmetic', difficulty: 'beginner', keywords: ['գումարում', 'հանում', 'գործողություն'] },
  { id: 'math-arith-3', title: 'Բազմապատկում և բաժանում', subtitle: 'Բազմապատկման աղյուսակ', category: 'arithmetic', difficulty: 'beginner', keywords: ['բազմապատկում', 'բաժանում', 'արտադրյալ'] },
  { id: 'math-arith-4', title: 'Պարզ և բաղադրյալ թվեր', subtitle: 'Թվերի դասակարգում', category: 'arithmetic', difficulty: 'intermediate', keywords: ['պարզ թիվ', 'բաժանարար', 'պարզ արտադրիչ'] },
  { id: 'math-arith-5', title: 'Ամենամեծ ընդհանուր բաժանարար', subtitle: 'ԵԸԲ գտնելու եղանակներ', category: 'arithmetic', difficulty: 'intermediate', keywords: ['ԵԸԲ', 'բաժանարար', 'Էվկլիդես'] },
  { id: 'math-arith-6', title: 'Ամենափոքր ընդհանուր բազմապատիկ', subtitle: 'ԱԸԲ գտնելու եղանակներ', category: 'arithmetic', difficulty: 'intermediate', keywords: ['ԱԸԲ', 'բազմապատիկ', 'կոտորակ'] },
  { id: 'math-arith-7', title: 'Կոտորակներ և տասնորդական թվեր', subtitle: 'Կոտորակների գործողություններ', category: 'arithmetic', difficulty: 'intermediate', keywords: ['կոտորակ', 'համարիչ', 'հայտարար'] },
  { id: 'math-arith-8', title: 'Տոկոսներ և հարաբերություններ', subtitle: 'Տոկոսային հաշվարկներ', category: 'arithmetic', difficulty: 'intermediate', keywords: ['տոկոս', 'հարաբերություն', 'համամասնություն'] },
  { id: 'math-arith-9', title: 'Բացասական թվեր', subtitle: 'Ամբողջ թվերի բազմություն', category: 'arithmetic', difficulty: 'intermediate', keywords: ['բացասական', 'ամբողջ թիվ', 'կոորդինատ'] },
  { id: 'math-arith-10', title: 'Աստիճան և արմատ', subtitle: 'Աստիճանային գործողություններ', category: 'arithmetic', difficulty: 'intermediate', keywords: ['աստիճան', 'արմատ', 'քառակուսի'] },
  
  // === ՀԱՆՐԱՀԱՇԻՎ ===
  { id: 'math-alg-1', title: 'Տառային արտահայտություններ', subtitle: 'Փոփոխականներ և հաստատուններ', category: 'algebra', difficulty: 'beginner', keywords: ['փոփոխական', 'գործակից', 'անդամ'] },
  { id: 'math-alg-2', title: 'Գծային հավասարումներ', subtitle: 'Մեկ անհայտով հավասարումներ', category: 'algebra', difficulty: 'intermediate', keywords: ['հավասարում', 'անհայտ', 'լուծում'] },
  { id: 'math-alg-3', title: 'Գծային անհավասարումներ', subtitle: 'Անհավասարումների լուծում', category: 'algebra', difficulty: 'intermediate', keywords: ['անհավասարում', 'միջակայք', 'նշան'] },
  { id: 'math-alg-4', title: 'Բանաձևերի ձևափոխություն', subtitle: 'Նույնություններ և ձևափոխում', category: 'algebra', difficulty: 'intermediate', keywords: ['բանաձև', 'նույնություն', 'փակագիծ'] },
  { id: 'math-alg-5', title: 'Քառակուսային հավասարումներ', subtitle: 'ax² + bx + c = 0', category: 'algebra', difficulty: 'intermediate', keywords: ['քառակուսային', 'դիսկրիմինանտ', 'արմատ'] },
  { id: 'math-alg-6', title: 'Ֆունկցիաներ և գրաֆիկներ', subtitle: 'Ֆունկցիոնալ կախվածություն', category: 'algebra', difficulty: 'intermediate', keywords: ['ֆունկցիա', 'գրաֆիկ', 'արգումենտ'] },
  { id: 'math-alg-7', title: 'Գծային ֆունկցիա', subtitle: 'y = kx + b', category: 'algebra', difficulty: 'intermediate', keywords: ['գծային', 'թեքում', 'հատում'] },
  { id: 'math-alg-8', title: 'Քառակուսային ֆունկցիա', subtitle: 'Պարաբոլ և հատկություններ', category: 'algebra', difficulty: 'intermediate', keywords: ['պարաբոլ', 'գագաթ', 'ճյուղ'] },
  { id: 'math-alg-9', title: 'Հակադարձ համեմատականություն', subtitle: 'y = k/x', category: 'algebra', difficulty: 'intermediate', keywords: ['հակադարձ', 'հիպերբոլ', 'ասիմպտոտ'] },
  { id: 'math-alg-10', title: 'Աստիճանային ֆունկցիա', subtitle: 'y = xⁿ', category: 'algebra', difficulty: 'advanced', keywords: ['աստիճանային', 'ցուցիչ', 'աճ'] },
  
  // === ԵՐԿՐԱՉԱՓՈՒԹՅՈՒՆ ===
  { id: 'math-geo-1', title: 'Կետ, ուղիղ, հատված', subtitle: 'Երկրաչափության հիմունքներ', category: 'geometry', difficulty: 'beginner', keywords: ['կետ', 'ուղիղ', 'հատված'] },
  { id: 'math-geo-2', title: 'Անկյուններ և տեսակները', subtitle: 'Սուր, ուղիղ, բութ անկյուններ', category: 'geometry', difficulty: 'beginner', keywords: ['անկյուն', 'աստիճան', 'չափիչ'] },
  { id: 'math-geo-3', title: 'Եռանկյուններ և տեսակները', subtitle: 'Հավասարակողմ, հավասարասրուն', category: 'geometry', difficulty: 'beginner', keywords: ['եռանկյուն', 'կողմ', 'անկյուն'] },
  { id: 'math-geo-4', title: 'Եռանկյան հատկություններ', subtitle: 'Անկյունների գումարը', category: 'geometry', difficulty: 'intermediate', keywords: ['հատկություն', 'միջնագիծ', 'բարձրություն'] },
  { id: 'math-geo-5', title: 'Պյութագորասի թեորեմ', subtitle: 'a² + b² = c²', category: 'geometry', difficulty: 'intermediate', keywords: ['Պյութագորաս', 'ուղղանկյուն', 'ներքնաձիգ'] },
  { id: 'math-geo-6', title: 'Ուղղանկյուն և շեղանկյուն', subtitle: 'Չորսանկյունների տեսակներ', category: 'geometry', difficulty: 'intermediate', keywords: ['ուղղանկյուն', 'շեղանկյուն', 'մակերես'] },
  { id: 'math-geo-7', title: 'Զուգահեռագիծ և տրապեզ', subtitle: 'Զուգահեռ կողմերով չորսանկյուններ', category: 'geometry', difficulty: 'intermediate', keywords: ['զուգահեռագիծ', 'տրապեզ', 'հիմք'] },
  { id: 'math-geo-8', title: 'Շրջան և շրջանագիծ', subtitle: 'Շառավիղ, տրամագիծ, աղեղ', category: 'geometry', difficulty: 'intermediate', keywords: ['շրջան', 'շառավիղ', 'երկարություն'] },
  { id: 'math-geo-9', title: 'Բազմանկյուններ', subtitle: 'Կանոնավոր և ոչ կանոնավոր', category: 'geometry', difficulty: 'intermediate', keywords: ['բազմանկյուն', 'անկյունագիծ', 'գագաթ'] },
  { id: 'math-geo-10', title: 'Տարածաչափական մարմիններ', subtitle: 'Խորանարդ, գունդ, բուրգ', category: 'geometry', difficulty: 'advanced', keywords: ['ծավալ', 'մակերևույթ', 'բուրգ'] },
  
  // === ԵՌԱՆԿՅՈՒՆԱՉԱՓՈՒԹՅՈՒՆ ===
  { id: 'math-trig-1', title: 'Սինուս և կոսինուս', subtitle: 'Եռանկյունաչափական ֆունկցիաներ', category: 'trigonometry', difficulty: 'intermediate', keywords: ['սինուս', 'կոսինուս', 'եռանկյուն'] },
  { id: 'math-trig-2', title: 'Տանգենս և կոտանգենս', subtitle: 'Լրացուցիչ ֆունկցիաներ', category: 'trigonometry', difficulty: 'intermediate', keywords: ['տանգենս', 'կոտանգենս', 'հարաբերություն'] },
  { id: 'math-trig-3', title: 'Եռանկյունաչափական նույնություններ', subtitle: 'sin² + cos² = 1', category: 'trigonometry', difficulty: 'advanced', keywords: ['նույնություն', 'բանաձև', 'ձևափոխ'] },
  { id: 'math-trig-4', title: 'Բանաձևերի գումարում և հանում', subtitle: 'sin(a±b), cos(a±b)', category: 'trigonometry', difficulty: 'advanced', keywords: ['գումարում', 'տարբերություն', 'փակագիծ'] },
  { id: 'math-trig-5', title: 'Կրկնակի անկյան բանաձևեր', subtitle: 'sin(2α), cos(2α)', category: 'trigonometry', difficulty: 'advanced', keywords: ['կրկնակի', 'կիսատ', 'աստիճան'] },
  
  // === ՄԱԹԵՄԱՏԻԿԱԿԱՆ ԱՆԱԼԻԶ ===
  { id: 'math-calc-1', title: 'Հաջորդականություններ', subtitle: 'Թվային հաջորդականություններ', category: 'calculus', difficulty: 'advanced', keywords: ['հաջորդականություն', 'անդամ', 'սահման'] },
  { id: 'math-calc-2', title: 'Սահմաններ և անվերջություն', subtitle: 'lim f(x)', category: 'calculus', difficulty: 'advanced', keywords: ['սահման', 'անվերջ', 'մոտեցում'] },
  { id: 'math-calc-3', title: 'Ածանցյալ և դիֆերենցում', subtitle: 'f\'(x)', category: 'calculus', difficulty: 'advanced', keywords: ['ածանցյալ', 'դիֆերենցում', 'արագություն'] },
  { id: 'math-calc-4', title: 'Ինտեգրալ և ինտեգրում', subtitle: '∫f(x)dx', category: 'calculus', difficulty: 'advanced', keywords: ['ինտեգրալ', 'ինտեգրում', 'մակերես'] },
  { id: 'math-calc-5', title: 'Ֆունկցիայի հետազոտություն', subtitle: 'Աճում, նվազում, экстремум', category: 'calculus', difficulty: 'advanced', keywords: ['հետազոտություն', 'էքստրեմում', 'կրիտիկական'] },
  
  // === ՎԻՃԱԿԱԳՐՈՒԹՅՈՒՆ և ՀԱՎԱՆԱԿԱՆՈՒԹՅՈՒՆ ===
  { id: 'math-stat-1', title: 'Տվյալների հավաքում և վերլուծություն', subtitle: 'Վիճակագրական տվյալներ', category: 'statistics', difficulty: 'intermediate', keywords: ['տվյալ', 'վիճակագրություն', 'աղյուսակ'] },
  { id: 'math-stat-2', title: 'Միջին թվաբանական', subtitle: 'Միջին արժեքի հաշվարկ', category: 'statistics', difficulty: 'intermediate', keywords: ['միջին', 'թվաբանական', 'գումար'] },
  { id: 'math-stat-3', title: 'Մեդիանա և մոդա', subtitle: 'Կենտրոնական միտումներ', category: 'statistics', difficulty: 'intermediate', keywords: ['մեդիանա', 'մոդա', 'դասակարգում'] },
  { id: 'math-stat-4', title: 'Դիսպերսիա և ստանդարտ շեղում', subtitle: 'Տվյալների ցրվածություն', category: 'statistics', difficulty: 'advanced', keywords: ['դիսպերսիա', 'շեղում', 'ցրված'] },
  { id: 'math-stat-5', title: 'Հավանականության տեսություն', subtitle: 'P(A) = m/n', category: 'statistics', difficulty: 'advanced', keywords: ['հավանականություն', 'իրադարձություն', 'պատահական'] },
  
  // === ՏՐԱՄԱԲԱՆՈՒԹՅՈՒՆ և ԿՈՄԲԻՆԱՏՈՐԻԿԱ ===
  { id: 'math-log-1', title: 'Տրամաբանական խնդիրներ', subtitle: 'Տրամաբանության հիմունքներ', category: 'logic', difficulty: 'beginner', keywords: ['տրամաբանություն', 'եզրակացություն', 'դատողություն'] },
  { id: 'math-log-2', title: 'Կոմբինատորիկա. Տեղափոխություններ', subtitle: 'n! տեղափոխություններ', category: 'logic', difficulty: 'intermediate', keywords: ['կոմբինատորիկա', 'տեղափոխություն', 'ֆակտորիալ'] },
  { id: 'math-log-3', title: 'Կոմբինատորիկա. Տեղադրություններ', subtitle: 'A(n,k) տեղադրություններ', category: 'logic', difficulty: 'intermediate', keywords: ['տեղադրություն', 'կարգ', 'տարբերակ'] },
  { id: 'math-log-4', title: 'Կոմբինատորիկա. Զուգորդություններ', subtitle: 'C(n,k) զուգորդություններ', category: 'logic', difficulty: 'intermediate', keywords: ['զուգորդություն', 'ընտրություն', 'կոմբինացիա'] },
  { id: 'math-log-5', title: 'Բինոմ Նյուտոնի', subtitle: '(a+b)ⁿ բանաձև', category: 'logic', difficulty: 'advanced', keywords: ['բինոմ', 'Նյուտոն', 'գործակից'] },
]

// Helper function to get topics by category
export function getMathTopicsByCategory(category: MathTopic['category']): MathTopic[] {
  return mathTopics.filter(t => t.category === category)
}

// Helper function to get topics by difficulty
export function getMathTopicsByDifficulty(difficulty: MathTopic['difficulty']): MathTopic[] {
  return mathTopics.filter(t => t.difficulty === difficulty)
}

// Get random unique topics for lesson generation
export function getRandomMathTopics(count: number, excludeIds: string[] = []): MathTopic[] {
  const available = mathTopics.filter(t => !excludeIds.includes(t.id))
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
