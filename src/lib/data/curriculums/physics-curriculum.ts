/**
 * Physics Curriculum - Ֆիզիկայի առանձին curriculum
 * Պարունակում է միայն ֆիզիկային վերաբերող թեմաներ
 */

export interface PhysicsTopic {
  id: string
  title: string
  subtitle: string
  category: 'mechanics' | 'thermodynamics' | 'electromagnetism' | 'optics' | 'quantum' | 'relativity' | 'nuclear'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  keywords: string[]
}

export const physicsTopics: PhysicsTopic[] = [
  // === ՄԵԽԱՆԻԿԱ ===
  { id: 'phys-mech-1', title: 'Մեխանիկական շարժում', subtitle: 'Հետագիծ, տեղափոխություն, ճանապարհ', category: 'mechanics', difficulty: 'beginner', keywords: ['շարժում', 'հետագիծ', 'տեղափոխություն'] },
  { id: 'phys-mech-2', title: 'Հավասարաչափ շարժում', subtitle: 'Արագություն և ժամանակ', category: 'mechanics', difficulty: 'beginner', keywords: ['հավասարաչափ', 'արագություն', 'ժամանակ'] },
  { id: 'phys-mech-3', title: 'Հավասարաչափ արագացող շարժում', subtitle: 'Արագացում և բանաձևեր', category: 'mechanics', difficulty: 'intermediate', keywords: ['արագացում', 'սկզբնական արագություն', 'բանաձև'] },
  { id: 'phys-mech-4', title: 'Ազատ անկում', subtitle: 'Գրավիտացիոն արագացում', category: 'mechanics', difficulty: 'intermediate', keywords: ['ազատ անկում', 'g', 'Գալիլեյ'] },
  { id: 'phys-mech-5', title: 'Նյութական կետի դինամիկա', subtitle: 'Նյուտոնի օրենքներ', category: 'mechanics', difficulty: 'intermediate', keywords: ['Նյուտոն', 'ուժ', 'իներցիա'] },
  { id: 'phys-mech-6', title: 'Ուժերի բնույթը', subtitle: 'Ծանրության, առաձգականության, շփման', category: 'mechanics', difficulty: 'intermediate', keywords: ['ծանրություն', 'առաձգականություն', 'շփում'] },
  { id: 'phys-mech-7', title: 'Իմպուլս և էներգիա', subtitle: 'Իմպուլսի պահպանման օրենք', category: 'mechanics', difficulty: 'intermediate', keywords: ['իմպուլս', 'էներգիա', 'բախում'] },
  { id: 'phys-mech-8', title: 'Մեխանիկական աշխատանք և հզորություն', subtitle: 'A = F·s', category: 'mechanics', difficulty: 'intermediate', keywords: ['աշխատանք', 'հզորություն', 'ջոուլ'] },
  { id: 'phys-mech-9', title: 'Պտտական շարժում', subtitle: 'Անկյունային արագություն', category: 'mechanics', difficulty: 'advanced', keywords: ['պտույտ', 'անկյունային', 'պարբերություն'] },
  { id: 'phys-mech-10', title: 'Տատանումներ և ալիքներ', subtitle: 'Ներդաշնակ տատանումներ', category: 'mechanics', difficulty: 'advanced', keywords: ['տատանում', 'ալիք', 'ռեզոնանս'] },
  
  // === ՋԵՐՄԱԴԻՆԱՄԻԿԱ ===
  { id: 'phys-thermo-1', title: 'Ջերմային շարժում', subtitle: 'Մոլեկուլային-կինետիկ տեսություն', category: 'thermodynamics', difficulty: 'beginner', keywords: ['ջերմային', 'մոլեկուլ', 'կինետիկ'] },
  { id: 'phys-thermo-2', title: 'Ջերմաստիճան և չափում', subtitle: 'Ջերմաչափեր և սանդղակներ', category: 'thermodynamics', difficulty: 'beginner', keywords: ['ջերմաստիճան', 'Ջերմաչափ', 'Կելվին'] },
  { id: 'phys-thermo-3', title: 'Իդեալական գազ', subtitle: 'Mendeleev-Clapeyron հավասարում', category: 'thermodynamics', difficulty: 'intermediate', keywords: ['գազ', 'ճնշում', 'ծավալ'] },
  { id: 'phys-thermo-4', title: 'Թերմոդինամիկայի առաջին օրենք', subtitle: 'Էներգիայի պահպանում', category: 'thermodynamics', difficulty: 'intermediate', keywords: ['ներքին էներգիա', 'աշխատանք', 'ջերմաքանակ'] },
  { id: 'phys-thermo-5', title: 'Թերմոդինամիկայի երկրորդ օրենք', subtitle: 'Էնտրոպիա և անդարձելիություն', category: 'thermodynamics', difficulty: 'advanced', keywords: ['էնտրոպիա', 'Carnot', 'ցիկլ'] },
  { id: 'phys-thermo-6', title: 'Ագրեգատային վիճակներ', subtitle: 'Պինդ, հեղուկ, գազային', category: 'thermodynamics', difficulty: 'intermediate', keywords: ['ագրեգատ', 'հալում', 'գոլորշիացում'] },
  { id: 'phys-thermo-7', title: 'Խոնավություն և ցողման կետ', subtitle: 'Օդի խոնավություն', category: 'thermodynamics', difficulty: 'intermediate', keywords: ['խոնավություն', 'ցողման', 'հագեցած'] },
  
  // === ԷԼԵԿՏՐԱԿԱՆՈՒԹՅՈՒՆ և ՄԱԳՆԻՍԱԿԱՆՈՒԹՅՈՒՆ ===
  { id: 'phys-elec-1', title: 'Էլեկտրական լիցք', subtitle: 'Լիցքավորված մասնիկներ', category: 'electromagnetism', difficulty: 'beginner', keywords: ['լիցք', 'էլեկտրոն', 'պրոտոն'] },
  { id: 'phys-elec-2', title: 'Էլեկտրական դաշտ', subtitle: 'Կուլոնի օրենք', category: 'electromagnetism', difficulty: 'intermediate', keywords: ['դաշտ', 'Կուլոն', 'ուժագիծ'] },
  { id: 'phys-elec-3', title: 'Հոսանք և լարում', subtitle: 'Օհմի օրենք', category: 'electromagnetism', difficulty: 'intermediate', keywords: ['հոսանք', 'լարում', 'դիմադրություն'] },
  { id: 'phys-elec-4', title: 'Էլեկտրական շղթաներ', subtitle: 'Հաջորդական և զուգահեռ', category: 'electromagnetism', difficulty: 'intermediate', keywords: ['շղթա', 'հաջորդական', 'զուգահեռ'] },
  { id: 'phys-elec-5', title: 'Մագնիսական դաշտ', subtitle: 'Մագնիսներ և դաշտի գծեր', category: 'electromagnetism', difficulty: 'intermediate', keywords: ['մագնիս', 'բևեռ', 'դաշտ'] },
  { id: 'phys-elec-6', title: 'Էլեկտրամագնիսական ինդուկցիա', subtitle: 'Faraday-ի օրենք', category: 'electromagnetism', difficulty: 'advanced', keywords: ['ինդուկցիա', 'հոսք', 'EMF'] },
  { id: 'phys-elec-7', title: 'Էլեկտրամագնիսական ալիքներ', subtitle: 'Ռադիոալիքներ, լույս', category: 'electromagnetism', difficulty: 'advanced', keywords: ['ալիք', 'հաճախություն', 'Maxwell'] },
  
  // === ՕՊՏԻԿԱ ===
  { id: 'phys-opt-1', title: 'Լույսի բնույթը', subtitle: 'Ալիքային և մասնիկային', category: 'optics', difficulty: 'intermediate', keywords: ['լույս', 'ֆոտոն', 'ալիք'] },
  { id: 'phys-opt-2', title: 'Անդրադարձում և բեկում', subtitle: 'Հայելիներ և ոսպնյակներ', category: 'optics', difficulty: 'intermediate', keywords: ['անդրադարձում', 'բեկում', 'Snell'] },
  { id: 'phys-opt-3', title: 'Ոսպնյակներ և պատկերներ', subtitle: 'Հավաքող և ցրող', category: 'optics', difficulty: 'intermediate', keywords: ['ոսպնյակ', 'ֆոկուս', 'պատկեր'] },
  { id: 'phys-opt-4', title: 'Դիսպերսիա և ինտերֆերենցիա', subtitle: 'Գույների առաջացում', category: 'optics', difficulty: 'advanced', keywords: ['դիսպերսիա', 'պրիզմա', 'ինտերֆերենցիա'] },
  { id: 'phys-opt-5', title: 'Դիֆրակցիա և բևեռացում', subtitle: 'Լույսի շեղում', category: 'optics', difficulty: 'advanced', keywords: ['դիֆրակցիա', 'բևեռացում', 'ճեղք'] },
  
  // === ՔՎԱՆՏԱՅԻՆ ՖԻԶԻԿԱ ===
  { id: 'phys-quant-1', title: 'Ֆոտոէֆեկտ', subtitle: 'Einstein-ի բանաձև', category: 'quantum', difficulty: 'advanced', keywords: ['ֆոտոէֆեկտ', 'աշխատանք', 'հաճախություն'] },
  { id: 'phys-quant-2', title: 'Ատոմի մոդելներ', subtitle: 'Bohr-ի մոդել', category: 'quantum', difficulty: 'advanced', keywords: ['ատոմ', 'Bohr', 'ուղեծիր'] },
  { id: 'phys-quant-3', title: 'Քվանտային մեխանիկա', subtitle: 'Ալիքային ֆունկցիա', category: 'quantum', difficulty: 'advanced', keywords: ['քվանտ', 'Schrödinger', 'հավանականություն'] },
  { id: 'phys-quant-4', title: 'Անորոշության սկզբունք', subtitle: 'Heisenberg', category: 'quantum', difficulty: 'advanced', keywords: ['անորոշություն', 'իմպուլս', 'կոորդինատ'] },
  
  // === ՀԱՐԱԲԵՐԱԿԱՆՈՒԹՅԱՆ ՏԵՍՈՒԹՅՈՒՆ ===
  { id: 'phys-rel-1', title: 'Հարաբերականության հատուկ տեսություն', subtitle: 'Ժամանակի դանդաղում', category: 'relativity', difficulty: 'advanced', keywords: ['հարաբերական', 'Einstein', 'ժամանակ'] },
  { id: 'phys-rel-2', title: 'E = mc²', subtitle: 'Զանգվածի և էներգիայի կապ', category: 'relativity', difficulty: 'advanced', keywords: ['էներգիա', 'զանգված', 'լույսի արագություն'] },
  
  // === ՄԻՋՈՒԿԱՅԻՆ ՖԻԶԻԿԱ ===
  { id: 'phys-nuc-1', title: 'Ատոմի միջուկ', subtitle: 'Պրոտոններ և նեյտրոններ', category: 'nuclear', difficulty: 'advanced', keywords: ['միջուկ', 'նուկլոն', 'կապի էներգիա'] },
  { id: 'phys-nuc-2', title: 'Ռադիոակտիվություն', subtitle: 'Ալֆա, բետա, գամմա', category: 'nuclear', difficulty: 'advanced', keywords: ['ռադիոակտիվ', 'տրոհում', 'կիսատրոհում'] },
  { id: 'phys-nuc-3', title: 'Միջուկային ռեակցիաներ', subtitle: 'Տրոհում և սինթեզ', category: 'nuclear', difficulty: 'advanced', keywords: ['ռեակցիա', 'ռեակտոր', 'պլազմա'] },
]

export function getPhysicsTopicsByCategory(category: PhysicsTopic['category']): PhysicsTopic[] {
  return physicsTopics.filter(t => t.category === category)
}

export function getPhysicsTopicsByDifficulty(difficulty: PhysicsTopic['difficulty']): PhysicsTopic[] {
  return physicsTopics.filter(t => t.difficulty === difficulty)
}

export function getRandomPhysicsTopics(count: number, excludeIds: string[] = []): PhysicsTopic[] {
  const available = physicsTopics.filter(t => !excludeIds.includes(t.id))
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
