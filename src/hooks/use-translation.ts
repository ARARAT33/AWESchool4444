'use client'

export function useTranslation() {
  const t = (key: string, variables?: Record<string, string | number>) => {
    const translations: Record<string, string> = {
      'home.greeting': 'Բարի գալուստ',
      'home.subtitle': 'Շարունակիր քո ուսումնական ճանապարհը',
      'stats.lessons': 'Դասեր',
      'stats.streak': 'Շղթա',
      'stats.points': 'Միավորներ',
      'stats.achievements': 'Նվաճումներ',
      'back': 'Հետ',
      'share.button': 'Կիսվել',
      'share.summary': 'Իմ առաջընթացը',
      'share.copied': 'Պատճենված է',
      'guides.title': 'Ուղեցույցներ',
      'ai.error.no_model_selected': 'Նախ ընտրիր մոդել կամ ավելացրու API բանալի կարգավորումներում։',
      'ai.status.attempting': 'Փորձում է {apiName} · {model} ({current}/{total})',
      'ai.status.fallback': '{apiName} ձախողվեց, անցնում է հաջորդին…',
      'ai.error.aborted': 'Ընդհատված է',
      'ai.error.generic': 'Սխալ՝ {message}։ Ստուգիր API բանալին և մոդելը կարգավորումներում։',
      'ai.new_chat': 'Նոր զրույց',
      'ai.no_chats': 'Դեռ զրույցներ չկան',
      'ai.delete_chat': 'Ջնջել զրույցը',
      'ai.chats': 'Զրույցներ',
      'ai.loading': 'Բեռնվում է…',
      'ai.welcome_title': 'Բարև, {userName}։ Ես քո AI ուսուցիչն եմ։',
      'ai.welcome_message': 'Հարցրու ինձ ցանկացած բան, և ես կսովորեցնեմ քեզ ամենալավ, ամենապարզ ձևով՝ քայլ առ քայլ։ Գրիր ցանկացած լեզվով։',
      'ai.input_placeholder': 'Գրիր հաղորդագրություն… (Enter՝ ուղարկելու համար)',
      'ai.stop': 'Կանգնեցնել',
      'ai.send': 'Ուղարկել',
      'ai.action.copy': 'Պատճենել',
      'ai.action.copied': 'Պատճենված է',
      'ai.action.clear_history': 'Ջնջել պատմությունը',
      'confirm_reset': 'Վստա՞հ ես, որ ուզում ես ջնջել ամբողջ առաջընթացը։',
      'reset': 'Զրոյացնել',
      'continue_learning': 'Շարունակել ուսումը',
      'daily_goal': 'Օրական նպատակ',
      'daily_goal_done': 'Ապրես, օրվա նպատակն իրագործված է։',
      'daily_goal_remaining': 'Մնացել է {n} դաս',
      'recently_viewed': 'Վերջերս դիտված',
      'stats.title': 'Վիճակագրություն',
      'stats.study_time': 'Ուսումնական ժամանակ',
      'stats.favorites': 'Սիրված դասեր',
      'stats.bookmarks': 'Էջանշաններ',
      'lesson.lessons': 'Դասեր',
      'lesson.completed': 'Ավարտված',
      'welcome.desc': 'Բարի գալուստ AWESchool: Սկսենք քո ուսումնական ճանապարհը։',
      'welcome.choose_avatar': 'Ընտրիր քո ավատարը',
      'welcome.name_placeholder': 'Մուտքագրիր անունդ',
      'welcome.start': 'Սկսել',
      'welcome.restore_file': 'Վերականգնել ֆայլից',
      'file.imported': 'Տվյալները հաջողությամբ ներմուծվեցին',
      'file.invalid': 'Սխալ ֆայլի ձևաչափ',
      'file.read_error': 'Ֆայլը կարդալու սխալ'
    }

    let translation = translations[key] || key
    if (variables) {
      Object.entries(variables).forEach(([k, v]) => {
        translation = translation.replace(`{${k}}`, String(v))
      })
    }
    return translation
  }

  const tText = (text: string) => text

  return { t, tText }
}
export const useTranslation = () => ({
  t: (key: string) => key, // Mock translation function
  tText: (text: string) => text, // Mock text translation function
});