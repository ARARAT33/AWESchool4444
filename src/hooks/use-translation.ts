'use client'

const strings: Record<string, string> = {
  'stats.streak': 'Օրերի շղթա', 'stats.points': 'Միավոր', 'stats.lessons': 'դաս', 'stats.achievements': 'նվաճում',
  'stats.title': 'Իմ վիճակագրությունը', 'stats.study_time': 'Ուսման ժամանակ՝', 'stats.favorites': 'սիրելի դաս', 'stats.bookmarks': 'էջանիշ',
  'home.greeting': 'Բարի գալուստ', 'home.subtitle': 'Սովորիր ամեն օր և բացահայտիր քո ներուժը։', 'lesson.lessons': 'դաս',
  'lesson.completed': 'ավարտված', 'continue_learning': 'Շարունակել ուսումը', 'daily_goal': 'Օրական նպատակ',
  'daily_goal_done': 'Հիանալի՛, այսօրվա նպատակն ավարտված է։', 'daily_goal_remaining': 'Մնաց {n} դաս՝ նպատակին հասնելու համար։',
  'recently_viewed': 'Վերջերս դիտված', 'my_achievements': 'Իմ նվաճումները', 'confirm_reset': 'Վստա՞հ եք, որ ուզում եք ջնջել առաջընթացը։',
  reset: 'Սկսել նորից', 'guides.title': 'Ուղեցույց', 'share.button': 'Կիսվել', 'share.creating': 'Պատրաստում ենք ամփոփումը…',
  'share.summary': 'առաջընթացի ամփոփում', 'share.completed_lessons': 'ավարտված դասեր', 'share.streak': 'շղթա',
  'share.points': 'միավոր', 'share.achievements': 'նվաճումներ', 'share.total_lessons': 'բոլոր դասերը', 'share.study_time': 'ուսման ժամանակ',
  'share.copied': 'Ամփոփումը պատճենվեց։', 'welcome.desc': 'Հայերեն ուսուցողական միջավայր՝ գիտելիքը խաղի վերածելու համար։',
  'welcome.choose_avatar': 'Ընտրիր քո ավատարը', 'welcome.name_placeholder': 'Ինչպե՞ս է քո անունը։',
  'welcome.start': 'Սկսել ուսումը', 'welcome.restore_file': 'Վերականգնել ֆայլից', 'file.imported': 'Առաջընթացը ներմուծվեց։',
  'file.invalid': 'Ֆայլը անվավեր է կամ վնասված։', 'file.read_error': 'Չհաջողվեց կարդալ ֆայլը։',
  'mode.school': 'դպրոց', 'mode.university': 'համալսարան', 'settings.title': 'Կարգավորումներ',
}

export function useTranslation() {
  const t = (key: string) => strings[key] || key
  const tText = (text: string) => text
  return { t, tText }
}
