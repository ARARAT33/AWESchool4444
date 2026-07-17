'use client'
import { useCallback } from 'react'

const translations: Record<string, string> = {
  'home.greeting': 'Բարի գալուստ', 
  'home.subtitle': 'Շարունակիր քո ուսումնական ճանապարհը',
  'stats.lessons': 'Դասեր',
  'stats.streak': 'Շղթա',
  'stats.points': 'Միավորներ',
  'stats.achievements': 'Նվաճումներ',
  'back': 'Հետ',
  'share.creating': 'Պատրաստում ենք...',
  'share.button': 'Կիսվել',
  'share.summary': 'Իմ առաջընթացը',
  'share.copied': 'Պատճենված է',
  'share.streak': 'Շղթա',
  'share.points': 'Միավորներ',
  'guides.title': 'Ուղեցույցներ',
  'ai.error.no_model_selected': 'Նախ ընտրիր մոդել կամ ավելացրու API բանալի կարգավորումներում։',
  'ai.status.attempting': 'Փորձում է {apiName} · {model} ({current}/{total})',
  'ai.status.fallback': '{apiName} ձախողվեց, անցնում է հաջորդին…',
  'ai.error.aborted': 'Ընդհատված է',
  'ai.error.generic': 'Սխալ՝ {message}։ Ստուգիր API բանալին և մոդելը կարգավորումներում։',
  'ai.new_chat': 'Նոր զրույց',
  'ai.settings.title': 'AI կարգավորումներ',
  'ai.settings.desc': 'Ավելացրու քո սեփական API բանալիները, ստեղծիր անսահմանափակ մոդելներ և խմբեր՝ ավտոմատ պահեստային անցումով (fallback)։ Ամեն ինչ պահվում է միայն քո սարքում։',
  'ai.settings.apis': 'API-ներ',
  'ai.settings.groups': 'Խմբեր',
  'ai.settings.teacher': 'Ուսուցիչ',
  'ai.settings.add_api': 'Ավելացնել API',
  'ai.settings.new_group': 'Նոր խումբ',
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
  'my_achievements': 'Իմ նվաճումները',
  'continue_learning': 'Շարունակել ուսումը',
  'daily_goal': 'Օրական նպատակ',
  'daily_goal_done': 'Ապրես, օրվա նպատակն իրագործված է։',
  'daily_goal_remaining': 'Մնացել է {n} դաս',
  'recently_viewed': 'Վերջերս դիտված',
  'share.completed_lessons': 'Ավարտված դասեր',
  'share.study_time': 'Ուսումնական ժամանակ',
  'share.total_lessons': 'Դասերի քանակը',
  'stats.title': 'Վիճակագրություն',
  'stats.study_time': 'Ուսումնական ժամանակ',
  'stats.favorites': 'Սիրված դասեր',
  'stats.bookmarks': 'Էջանշաններ',
  'lesson.lessons': 'Դասեր',
  'lesson.completed': 'Ավարտված',
  'mode.school': 'Դպրոց',
  'mode.university': 'Համալսարան',
  'welcome.desc': 'Բարի գալուստ AWESchool: Սկսենք քո ուսումնական ճանապարհը։',
  'welcome.choose_avatar': 'Ընտրիր քո ավատարը',
  'welcome.name_placeholder': 'Մուտքագրիր անունդ',
  'welcome.start': 'Սկսել',
  'welcome.restore_file': 'Վերականգնել ֆայլից',
  'welcome.restore_success': 'Տվյալները հաջողությամբ վերականգնվեցին',
  'file.imported': 'Տվյալները հաջողությամբ ներմուծվեցին',
  'file.invalid': 'Սխալ ֆայլի ձևաչափ',
  'file.read_error': 'Ֆայլը կարդալու սխալ',
  'file.password_required': 'Գաղտնաբառը պարտադիր է',
  'file.exported': 'Տվյալները հաջողությամբ արտահանվեցին',
  'file.export_error': 'Արտահանումը ձախողվեց',
  'file.decrypt_error': 'Ծածկագրավորման սխալ։ Սխալ գաղտնաբառ կամ կորսված տվյալներ։',
}

export function useTranslation() {
  const t = useCallback((key: string, variables?: Record<string, string | number>) => { 
    let translation = translations[key] || key
    if (variables) {
      Object.entries(variables).forEach(([k, v]) => {
        translation = translation.replaceAll(`{${k}}`, String(v))
      })
    }
    return translation
  }, [])

  // Օպտիմալացված է `useCallback`-ով, որպեսզի անտեղի չվերստեղծվի
  const tText = useCallback((text: string) => text, [])

  return { t, tText }
}