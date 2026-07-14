'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { subjects, getSubject } from '@/lib/data/subjects'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Trophy, Star, RefreshCw, Zap, Lightbulb, Play, CheckCircle, FileText, Delete } from 'lucide-react'
import { useProgressStore } from '@/lib/store/progress'
import { toast } from 'sonner'

interface GamesPageProps {
  onBack: () => void
  onPlay: (subjectId: string) => void
  subjectId?: string
}

export function GamesPage({ onBack, onPlay, subjectId }: GamesPageProps) {
  if (subjectId) {
    return <SubjectGame subjectId={subjectId} onBack={onBack} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="hover:bg-violet-100">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Վերադառնալ
            </Button>
            <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center gap-2">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Ուսուցողական Խաղեր
            </h1>
          </div>
          <div className="text-sm text-gray-500 bg-white/80 border px-4 py-2 rounded-full">
            💡 Ընտրեք առարկան՝ յուրահատուկ խաղ խաղալու համար
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {subjects.map((subject, idx) => {
            let gameDesc = "Բառախաղ և տերմինների հավաքում"
            if (subject.category === 'computer') {
              gameDesc = "Կոդի Փրկիչ. սինտաքսի ուղղում"
            } else if (subject.category === 'core' && (subject.id === 'math' || subject.id === 'physics') || subject.category === 'science') {
              gameDesc = "Գիտական Սպրինտ. արագ բանաձևեր"
            }

            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="h-full"
              >
                <Card 
                  className="p-6 h-full flex flex-col justify-between cursor-pointer transition-all shadow-md hover:shadow-xl border-2 border-slate-100 hover:border-violet-400 bg-gradient-to-br from-white to-slate-50/50"
                  onClick={() => onPlay(subject.id)}
                >
                  <div>
                    <div className="text-5xl mb-4 bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center filter drop-shadow-sm">
                      {subject.icon}
                    </div>
                    <h3 className="font-extrabold text-xl mb-1 text-slate-800">{subject.name}</h3>
                    <p className="text-xs font-semibold text-violet-600 tracking-wider uppercase mb-3">
                      {subject.category === 'computer' ? '🖥️ ՏՏ Խաղ' :
                       subject.category === 'science' || subject.id === 'math' || subject.id === 'physics' ? '🔬 Գիտական Խաղ' : '📚 Հումանիտար Խաղ'}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{gameDesc}</p>
                  </div>
                  
                  <Button className="w-full mt-6 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-md">
                    <Play className="w-4 h-4 mr-1.5 fill-white text-white" />
                    Խաղալ
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function getGameConfig(subject: any) {
  if (!subject) return { gameType: 'speller' as const, questions: [] }

  // Օգնող ֆունկցիա զանգվածը խառնելու համար
  const shuffleArray = (arr: any[]) => {
    return [...arr].sort(() => Math.random() - 0.5)
  }

  // 1. ՍՊՐԻՆՏ ԽԱՂ (Գիտությունների և Մաթեմատիկայի համար)
  if (
    subject.category === 'science' || 
    subject.id === 'math' || 
    subject.id === 'physics' || 
    subject.id === 'chemistry' || 
    subject.id === 'astronomy' || 
    subject.id === 'medicine' ||
    subject.id === 'anatomy' ||
    subject.id === 'biology'
  ) {
    let staticQuestions = []
    if (subject.id === 'math') {
      staticQuestions = [
        { question: "Լուծիր՝ 7 × 8 + 15", options: ["71", "61", "56", "68"], correctAnswer: 0, explanation: "7 × 8 = 56, 56 + 15 = 71" },
        { question: "Գտիր x-ը. 3x - 9 = 12", options: ["5", "7", "6", "8"], correctAnswer: 1, explanation: "3x = 21 => x = 7" },
        { question: "Որքա՞ն է 200-ի 15%-ը", options: ["20", "25", "30", "40"], correctAnswer: 2, explanation: "200 × 0.15 = 30" },
        { question: "Հաշվիր քառակուսու մակերեսը, եթե կողմը 9 սմ է", options: ["36 սմ²", "81 սմ²", "18 սմ²", "27 սմ²"], correctAnswer: 1, explanation: "9 × 9 = 81" },
        { question: "Հաշվիր՝ 2^5", options: ["10", "16", "32", "64"], correctAnswer: 2, explanation: "2 × 2 × 2 × 2 × 2 = 32" }
      ]
    } else if (subject.id === 'physics') {
      staticQuestions = [
        { question: "F = m × a. Եթե m = 6 կգ, a = 5 մ/վ², գտիր ուժը (F)", options: ["11 Ն", "30 Ն", "1.2 Ն", "25 Ն"], correctAnswer: 1, explanation: "F = 6 × 5 = 30 Ն" },
        { question: "Ո՞րն է լույսի արագությունը վակուումում", options: ["~300,000 կմ/վ", "~3,000 կմ/վ", "~30,000 կմ/վ", "~300,000 մ/վ"], correctAnswer: 0, explanation: "Լույսի արագությունը վակուումում մոտավորապես 300,000 կմ/վ է:" },
        { question: "U = I × R (Օհմի օրենք)։ Եթե U = 12Վ, R = 4 Օհմ, գտիր I-ն", options: ["48 Ա", "16 Ա", "3 Ա", "8 Ա"], correctAnswer: 2, explanation: "I = U / R = 12 / 4 = 3 Ա" },
        { question: "Էներգիայի ո՞ր տեսակն է պայմանավորված մարմնի շարժմամբ", options: ["Պոտենցիալ", "Կինետիկ", "Ջերմային", "Քիմիական"], correctAnswer: 1, explanation: "Շարժվող մարմինն օժտված է կինետիկ էներգիայով:" },
        { question: "Ո՞րն է աշխատանքի չափման միավորը ՄՀ-ում", options: ["Վատտ", "Նյուտոն", "Ջոուլ", "Պասկալ"], correctAnswer: 2, explanation: "Աշխատանքի և էներգիայի չափման միավորը Ջոուլն է (Ջ):" }
      ]
    } else if (subject.id === 'chemistry') {
      staticQuestions = [
        { question: "Ո՞րն է ջրի քիմիական բանաձևը", options: ["CO2", "H2O", "NaCl", "H2SO4"], correctAnswer: 1, explanation: "Ջրի քիմիական բանաձևն է H2O:" },
        { question: "Ո՞րն է թթվածնի քիմիական նշանը պարբերական աղյուսակում", options: ["O", "Ox", "T", "C"], correctAnswer: 0, explanation: "Թթվածնի նշանն է O:" },
        { question: "Ի՞նչ է NaCl-ը", options: ["Շաքար", "Կերակրի աղ", "Սոդա", "Թթու"], correctAnswer: 1, explanation: "NaCl-ը նատրիումի քլորիդն է՝ կերակրի սովորական աղը:" },
        { question: "Ո՞ր տարրն է ամենատարածվածը տիեզերքում", options: ["Հելիում", "Թթվածին", "Ազոտ", "Ջրածին"], correctAnswer: 3, explanation: "Ջրածինը (H) տիեզերքի ամենատարածված տարրն է:" },
        { question: "Ի՞նչ ռեակցիա է տեղի ունենում թթվի և հիմքի փոխազդեցությունից", options: ["Օքսիդացում", "Չեզոքացում", "Քայքայում", "Միացում"], correctAnswer: 1, explanation: "Թթվի և հիմքի փոխազդեցությունից առաջանում է աղ և ջուր, որը կոչվում է չեզոքացում:" }
      ]
    } else {
      staticQuestions = [
        { question: "Ո՞րն է Արեգակնային համակարգի ամենամեծ մոլորակը", options: ["Սատուրն", "Յուպիտեր", "Երկիր", "Նեպտուն"], correctAnswer: 1, explanation: "Յուպիտերը հանդիսանում է Արեգակնային համակարգի ամենամեծ մոլորակը:" },
        { question: "Ո՞ր մոլորակն է հայտնի որպես «Կարմիր մոլորակ»", options: ["Վեներա", "Մերկուրի", "Մարս", "Յուպիտեր"], correctAnswer: 2, explanation: "Մարսն ունի կարմրավուն երանգ երկաթի օքսիդի պատճառով:" },
        { question: "Ի՞նչ է Արեգակը իր բնույթով", options: ["Աստղ", "Մոլորակ", "Աստղակերպ", "Գալակտիկա"], correctAnswer: 0, explanation: "Արեգակը G դասի դեղին թզուկ աստղ է:" },
        { question: "Ո՞ր մոլորակն է ամենամոտը Արեգակին", options: ["Վեներա", "Երկիր", "Մերկուրի", "Մարս"], correctAnswer: 2, explanation: "Մերկուրին Արեգակնային համակարգի Արեգակին ամենամոտ մոլորակն է:" },
        { question: "Ի՞նչ գալակտիկայում է գտնվում մեր մոլորակը", options: ["Անդրոմեդա", "Ծիր Կատին", "Մագելանի ամպ", "Սոմբրերո"], correctAnswer: 1, explanation: "Մեր Արեգակնային համակարգը գտնվում է Ծիր Կատին (Milky Way) գալակտիկայում:" }
      ]
    }

    // Դինամիկ հավաքագրում դասագրքից
    let harvestedQuestions: any[] = []
    if (subject.lessons) {
      subject.lessons.forEach((lesson: any) => {
        if (lesson.quiz && Array.isArray(lesson.quiz)) {
          lesson.quiz.forEach((q: any) => {
            harvestedQuestions.push({
              question: q.question,
              options: q.options,
              correctAnswer: q.correctAnswer,
              explanation: q.explanation || `Ճիշտ պատասխանն է՝ ${q.options[q.correctAnswer]}`
            })
          })
        }
      })
    }

    // Միավորում և խառնում ենք հարցերը (վերցնում ենք 12 հարց)
    const combined = [...staticQuestions, ...harvestedQuestions]
    const finalQuestions = shuffleArray(combined).slice(0, 12)

    return { gameType: 'sprint' as const, questions: finalQuestions }
  }

  // 2. ԿՈԴԻ ՓՐԿԻՉ (ՏՏ և Ծրագրավորման համար)
  if (subject.category === 'computer' || subject.id === 'robotics' || subject.id === 'logic') {
    let qList = []
    if (subject.id === 'programming' || subject.id === 'python') {
      qList = [
        { question: "Լրացրու Python ֆունկցիայի սահմանումը.", code: "____ calculate_area(width, height):\n    return width * height", options: ["function", "def", "func", "define"], correctAnswer: 1, explanation: "Python-ում ֆունկցիաները սահմանվում են def բանալի բառով:" },
        { question: "Ինչպե՞ս ենք ստեղծում հաստատուն JavaScript-ում.", code: "____ PI = 3.14159;", options: ["var", "let", "const", "immutable"], correctAnswer: 2, explanation: "const բանալի բառով հայտարարված փոփոխականները հաստատուն են:" },
        { question: "Լրացրու Python ցիկլը 0-ից 4 թվերը տպելու համար.", code: "for i in ____(5):\n    print(i)", options: ["list", "range", "loop", "array"], correctAnswer: 1, explanation: "range(5)-ը գեներացնում է հաջորդականություն 0-ից մինչև 4 թվերով:" },
        { question: "Լրացրու պայմանի ստուգումը JavaScript-ում (մեծ կամ հավասար 18).", code: "if (age ____ 18) {\n    console.log('Չափահաս');\n}", options: ["=", "==", ">=", "=>"], correctAnswer: 2, explanation: ">= օպերատորը ստուգում է մեծ կամ հավասար լինելը:" },
        { question: "Ինչպե՞ս տպել տեքստ էկրանին Python-ում.", code: "____(\"Բարև Ձեզ\")", options: ["echo", "console.log", "system.out", "print"], correctAnswer: 3, explanation: "Python-ում տեքստ տպելու համար օգտագործվում է print() ֆունկցիան:" },
        { question: "Ինչպե՞ս ստուգել զանգվածի երկարությունը JavaScript-ում.", code: "const len = myArray.____;", options: ["size", "count", "length", "dimensions"], correctAnswer: 2, explanation: "JavaScript զանգվածներն ունեն length հատկություն:" },
        { question: "Ինչպե՞ս ստեղծել դաս (Class) Python-ում.", code: "____ Car:\n    def __init__(self):\n        pass", options: ["struct", "class", "constructor", "object"], correctAnswer: 1, explanation: "Python-ում դասերը ստեղծվում են class բանալի բառով:" }
      ]
    } else if (subject.id === 'database') {
      qList = [
        { question: "Գրիր ճիշտ SQL հարցումը բոլոր օգտատերերին ընտրելու համար.", code: "SELECT * ____ users;", options: ["IN", "FROM", "WHERE", "OF"], correctAnswer: 1, explanation: "SQL-ում աղյուսակից տվյալներ ընտրելու համար օգտագործվում է FROM բառը:" },
        { question: "Ավելացրու նոր տող աղյուսակում.", code: "____ INTO users (name, age) VALUES ('Աննա', 20);", options: ["ADD", "UPDATE", "INSERT", "CREATE"], correctAnswer: 2, explanation: "Նոր տվյալներ ավելացնելու համար օգտագործվում է INSERT INTO հրամանը:" },
        { question: "Ֆիլտրիր օգտատերերին ըստ տարիքի.", code: "SELECT * FROM users ____ age > 18;", options: ["HAVING", "WHERE", "WHEN", "FILTER"], correctAnswer: 1, explanation: "WHERE օպերատորն օգտագործվում է տողերը ֆիլտրելու համար:" },
        { question: "Դասավորիր արդյունքները ըստ անվան՝ այբբենական կարգով.", code: "SELECT * FROM users ORDER ____ name ASC;", options: ["BY", "TO", "WITH", "ON"], correctAnswer: 0, explanation: "Տվյալների դասավորման համար օգտագործվում է ORDER BY հրամանը:" },
        { question: "Փոխիր օգտատիրոջ տարիքը.", code: "UPDATE users ____ age = 21 WHERE id = 1;", options: ["PUT", "SET", "CHANGE", "TO"], correctAnswer: 1, explanation: "UPDATE հրամանի հետ միասին օգտագործվում է SET բանալի բառը:" },
        { question: "Ջնջիր բոլոր օգտատերերին աղյուսակից.", code: "____ FROM users;", options: ["DELETE", "DROP", "REMOVE", "CLEAR"], correctAnswer: 0, explanation: "DELETE FROM հրամանը ջնջում է տողերը աղյուսակից:" }
      ]
    } else if (subject.id === 'javascript' || subject.id === 'react') {
      qList = [
        { question: "Լրացրու React-ի հուկը (Hook) վիճակ սահմանելու համար.", code: "const [count, setCount] = ____(0);", options: ["useRef", "useState", "useEffect", "useReducer"], correctAnswer: 1, explanation: "useState հուկը React-ում վիճակ (state) ստեղծելու հիմնական գործիքն է:" },
        { question: "Լրացրու էֆեկտի հուկը React-ում.", code: "____(() => {\n    console.log('Կոմպոնենտը տեղադրվեց');\n}, []);", options: ["useEffect", "useCallback", "useLayoutEffect", "useMemo"], correctAnswer: 0, explanation: "useEffect-ն օգտագործվում է կողմնակի էֆեկտներ (side effects) կառավարելու համար:" },
        { question: "Ինչպե՞ս արտահանել կոմպոնենտը ES6-ում.", code: "____ default MyComponent;", options: ["export", "import", "require", "module"], correctAnswer: 0, explanation: "ES6 մոդուլներում արտահանման համար օգտագործվում է export բանալի բառը:" }
      ]
    } else {
      qList = [
        { question: "Լրացրու HTML պիտակը (tag) հղում ստեղծելու համար.", code: "<____ href=\"https://google.com\">Google</____>", options: ["link", "href", "a", "url"], correctAnswer: 2, explanation: "HTML-ում հղումները ստեղծվում են <a> պիտակի օգնությամբ:" },
        { question: "CSS-ում տարրերի միջև արտաքին հեռավորություն սահմանելը.", code: "div {\n    ____: 20px; /* արտաքին հեռավորություն */\n}", options: ["padding", "margin", "border", "gap"], correctAnswer: 1, explanation: "margin-ը սահմանում է տարրի արտաքին հեռավորությունը:" },
        { question: "CSS Flexbox-ում տարրերը կենտրոնացնել հորիզոնական առանցքով.", code: ".container {\n    display: flex;\n    justify-____: center;\n}", options: ["align", "items", "content", "center"], correctAnswer: 2, explanation: "justify-content: center հրամանը կենտրոնացնում է հորիզոնական:" },
        { question: "Ինչպե՞ս ստեղծել կարևորագույն վերնագիր HTML-ում.", code: "<____>Գլխավոր Վերնագիր</____>", options: ["h1", "title", "head", "header"], correctAnswer: 0, explanation: "<h1> պիտակն օգտագործվում է առաջին կարգի վերնագրի համար:" },
        { question: "Ինչպե՞ս փոխել տեքստի գույնը CSS-ով.", code: "p {\n    ____: blue;\n}", options: ["text-color", "font-color", "color", "background"], correctAnswer: 2, explanation: "color հատկությունը պատասխանատու է տեքստի գույնի համար:" },
        { question: "Լրացրու CSS Grid-ի սահմանումը.", code: ".grid-container {\n    display: ____;\n}", options: ["flex", "block", "grid", "inline"], correctAnswer: 2, explanation: "display: grid սահմանում է ցանցային դասավորություն (CSS Grid):" }
      ]
    }

    return { gameType: 'rescuer' as const, questions: shuffleArray(qList).slice(0, 6) }
  }

  // 3. ԲԱՌԱԽԱՂ (Այլ բոլոր առարկաների համար՝ Հումանիտար, Բիզնես, Լեզուներ և այլն)
  let staticWords = []
  if (subject.id === 'geography') {
    staticWords = [
      { word: "ԵՐԿԻՐ", hint: "Մեր կապույտ մոլորակը, որտեղ մենք բոլորս ապրում ենք:" },
      { word: "ՄԱՅՐՑԱՄԱՔ", hint: "Երկրագնդի ցամաքային խոշոր տարածքներից մեկը (օրինակ՝ Եվրասիա):" },
      { word: "ՔԱՐՏԵԶ", hint: "Երկրի մակերևույթի փոքրացված պատկերը հարթության վրա:" },
      { word: "ԿԼԻՄԱ", hint: "Տվյալ վայրին բնորոշ բազմամյա եղանակային ռեժիմը:" },
      { word: "ՕՎԿԻԱՆՈՍ", hint: "Երկրի ջրային ոլորտի ամենախոշոր բաղադրիչը:" }
    ]
  } else if (subject.id === 'history') {
    staticWords = [
      { word: "ՊԱՏՄՈՒԹՅՈՒՆ", hint: "Գիտություն անցյալի դեպքերի և իրադարձությունների մասին:" },
      { word: "ԹԱԳԱՎՈՐ", hint: "Միապետական պետության գլուխը, արքա:" },
      { word: "ԱՐՑԱԽ", hint: "ՊԱՏՄԱԿԱՆ Հայաստանի 10-րդ նահանգը, լեռնային երկիր:" },
      { word: "ԱՆԻ", hint: "Հայաստանի միջնադարյան մայրաքաղաքը՝ հայտնի որպես 1001 եկեղեցիների քաղաք:" },
      { word: "ՏԻԳՐԱՆ", hint: "Հայոց Մեծն արքա, ում օրոք Հայաստանը դարձավ ծովից ծով պետություն:" }
    ]
  } else if (subject.id === 'english') {
    staticWords = [
      { word: "SCHOOL", hint: "Անգլերեն բառ, որը նշանակում է «Դպրոց»:" },
      { word: "TEACHER", hint: "Անգլերեն բառ, որը նշանակում է «Ուսուցիչ»:" },
      { word: "LEARN", hint: "Անգլերեն բառ, որը նշանակում է «Սովորել»:" },
      { word: "STUDENT", hint: "Անգլերեն բառ, որը նշանակում է «Ուսանող»:" },
      { word: "FRIEND", hint: "Անգլերեն բառ, որը նշանակում է «Ընկեր»:" }
    ]
  } else if (subject.id === 'biology') {
    staticWords = [
      { word: "ԲՋԻՋ", hint: "Բոլոր կենդանի օրգանիզմների կառուցվածքային տարրական միավորը:" },
      { word: "ԴՆԹ", hint: "Գենետիկական տեղեկատվություն կրող մոլեկուլը:" },
      { word: "ԿՅԱՆՔ", hint: "Նյութի շարժման բարձրագույն ձևը, օրգանիզմների գոյությունը:" },
      { word: "ՕՐԳԱՆԻԶՄ", hint: "Կենդանի համակարգ, որն ունի ինքնակառավարման հատկություն:" },
      { word: "ԲՆՈՒԹՅՈՒՆ", hint: "Մեզ շրջապատող նյութական աշխարհը՝ իր ողջ բազմազանությամբ:" }
    ]
  } else {
    staticWords = [
      { word: "ԳԻՏԵԼԻՔ", hint: "Տեղեկատվության, փաստերի և հմտությունների ամբողջությունը:" },
      { word: "ՈՒՍՈՒՄ", hint: "Սովորելու և գիտելիք ձեռք բերելու գործընթացը:" },
      { word: "ԴԱՍԱՐԱՆ", hint: "Սենյակ դպրոցում, որտեղ անցկացվում են դասերը:" },
      { word: "ԳՐԱԴԱՐԱՆ", hint: "Գրքերի պահպանման և ընթերցանության վայր:" },
      { word: "ԳՐԻՉ", hint: "Գրելու համար նախատեսված հիմնական գործիքը:" }
    ]
  }

  // Դինամիկ հավաքագրում դասագրքերի Key Terms-ից (առավելագույն ընդլայնում)
  let harvestedWords: any[] = []
  if (subject.lessons) {
    subject.lessons.forEach((lesson: any) => {
      if (lesson.content && lesson.content.keyTerms && Array.isArray(lesson.content.keyTerms)) {
        lesson.content.keyTerms.forEach((kt: any) => {
          // Ստեղծում ենք միայն տառերով բառեր, առանց բացատների, պարզեցված խաղալու համար
          const cleanWord = kt.term.toUpperCase().replace(/[^Ա-ՖևA-Z]/g, '')
          if (cleanWord.length >= 3 && cleanWord.length <= 11) {
            harvestedWords.push({
              word: cleanWord,
              hint: kt.definition
            })
          }
        })
      }
    })
  }

  const combinedWords = [...staticWords, ...harvestedWords]
  // Վերցնում ենք 8 եզակի բառախաղ ամեն անգամ
  const finalWords = shuffleArray(combinedWords).slice(0, 8)

  return { gameType: 'speller' as const, questions: finalWords }
}

interface SpellerGameProps {
  word: string
  hint: string
  onCorrect: () => void
}

function SpellerGame({ word, hint, onCorrect }: SpellerGameProps) {
  const [scrambledLetters] = useState(() => {
    const letters = word.split('')
    let shuffled = [...letters].sort(() => Math.random() - 0.5)
    while (shuffled.join('') === word && letters.length > 1) {
      shuffled = [...letters].sort(() => Math.random() - 0.5)
    }
    return shuffled
  })
  const [spelledLetters, setSpelledLetters] = useState<string[]>([])
  const [letterUsedIndexes, setLetterUsedIndexes] = useState<number[]>([])

  const handleLetterClick = (char: string, index: number) => {
    if (letterUsedIndexes.includes(index)) return

    const newUsed = [...letterUsedIndexes, index]
    const newSpelled = [...spelledLetters, char]

    setLetterUsedIndexes(newUsed)
    setSpelledLetters(newSpelled)

    if (newSpelled.length === word.length) {
      if (newSpelled.join('') === word) {
        onCorrect()
      } else {
        toast.error("😢 Սխալ դասավորություն, փորձիր նորից")
        setTimeout(() => {
          setSpelledLetters([])
          setLetterUsedIndexes([])
        }, 1000)
      }
    }
  }

  const handleResetSpeller = () => {
    setSpelledLetters([])
    setLetterUsedIndexes([])
  }

  return (
    <div className="space-y-6">
      {/* Hint Card */}
      <div className="mb-6 p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex items-start gap-3 text-left">
        <Lightbulb className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5 animate-pulse" />
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Հուշում / Սահմանում</div>
          <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed">
            {hint}
          </p>
        </div>
      </div>

      {/* Spelled / Target box */}
      <div className="mb-8 min-h-[64px] flex flex-wrap gap-2 justify-center items-center p-4 bg-slate-900 border border-dashed border-slate-800 rounded-2xl">
        {spelledLetters.length > 0 ? (
          spelledLetters.map((char, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-black text-lg md:text-xl rounded-xl bg-violet-600 border border-violet-500 text-white shadow-md shadow-violet-950/40"
            >
              {char}
            </motion.div>
          ))
        ) : (
          <span className="text-slate-500 text-sm italic">Սեղմեք ներքևի տառերը բառը հավաքելու համար</span>
        )}
      </div>

      {/* Scrambled letter options */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {scrambledLetters.map((char, i) => {
          const isUsed = letterUsedIndexes.includes(i)
          return (
            <motion.button
              key={i}
              whileHover={!isUsed ? { scale: 1.1 } : {}}
              whileTap={!isUsed ? { scale: 0.95 } : {}}
              onClick={() => handleLetterClick(char, i)}
              disabled={isUsed}
              className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-extrabold text-lg md:text-xl rounded-full transition-all border-2 ${
                isUsed 
                  ? 'bg-slate-900/50 border-slate-900 text-slate-700 cursor-default opacity-20' 
                  : 'bg-slate-800 hover:bg-slate-700 hover:border-violet-400 border-slate-700 text-slate-100 shadow-lg'
              }`}
            >
              {char}
            </motion.button>
          )
        })}
      </div>

      {/* Control actions */}
      <div className="flex justify-center">
        <Button 
          variant="outline" 
          onClick={handleResetSpeller} 
          disabled={spelledLetters.length === 0}
          className="border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-300 text-xs py-1 h-8 rounded-lg"
        >
          <Delete className="w-3.5 h-3.5 mr-1" />
          Մաքրել
        </Button>
      </div>
    </div>
  )
}

function SubjectGame({ subjectId, onBack }: { subjectId: string; onBack: () => void }) {
  const subject = getSubject(subjectId)
  const { addPoints } = useProgressStore()

  const config = getGameConfig(subject)
  const gameType = config.gameType
  const questions = config.questions

  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  
  // Timer for sprint game
  const [timeLeft, setTimeLeft] = useState(15)
  const [streak, setStreak] = useState(0)

  // Speller win event
  const handleSpellerCorrect = () => {
    setScore(s => s + 1)
    toast.success("👏 Ճիշտ է՛!")
    
    try {
      import('canvas-confetti').then((confetti) => {
        confetti.default({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#8b5cf6', '#3b82f6', '#10b981']
        })
      })
    } catch {}

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        setShowResult(true)
        addPoints((score + 1) * 10)
      }
    }, 1200)
  }

  // Timer logic for Sprint Game
  useEffect(() => {
    if (gameType !== 'sprint' || showResult || questions.length === 0) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSprintNext(false)
          return 15
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameType, currentIndex, showResult, questions])

  const handleSprintNext = (wasCorrect: boolean) => {
    if (wasCorrect) {
      setScore(s => s + 1)
      setStreak(st => st + 1)
      toast.success("⚡ Ճիշտ պատասխան! +10 միավոր")
      
      try {
        import('canvas-confetti').then((confetti) => {
          confetti.default({
            particleCount: 30,
            spread: 40,
            origin: { y: 0.8 }
          })
        })
      } catch {}
    } else {
      setStreak(0)
      toast.error(`❌ Ժամանակն սպառվեց կամ սխալ պատասխան: Ճիշտը՝ ${questions[currentIndex]?.options[questions[currentIndex]?.correctAnswer]}`)
    }

    setSelectedAnswer(null)
    setTimeLeft(15)

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowResult(true)
      addPoints((score + (wasCorrect ? 1 : 0)) * 10)
    }
  }

  // Answer handler for Sprint & Rescuer
  const handleOptionClick = (optionIdx: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(optionIdx)

    const isCorrect = optionIdx === questions[currentIndex].correctAnswer

    if (gameType === 'sprint') {
      setTimeout(() => {
        handleSprintNext(isCorrect)
      }, 1500)
    } else {
      if (isCorrect) {
        setScore(s => s + 1)
        toast.success("💻 Կոդը հաջողությամբ աշխատեց!")
        try {
          import('canvas-confetti').then((confetti) => {
            confetti.default({
              particleCount: 50,
              spread: 50,
              origin: { y: 0.8 }
            })
          })
        } catch {}
      } else {
        toast.error("❌ Սինտաքսային սխալ կոդում:")
      }

      setTimeout(() => {
        setSelectedAnswer(null)
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(currentIndex + 1)
        } else {
          setShowResult(true)
          addPoints((score + (isCorrect ? 1 : 0)) * 10)
        }
      }, 2000)
    }
  }

  const handleRestartGame = () => {
    setCurrentIndex(0)
    setScore(0)
    setStreak(0)
    setShowResult(false)
    setSelectedAnswer(null)
    setTimeLeft(15)
  }

  if (!subject || questions.length === 0) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 p-4 md:p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <Button variant="ghost" onClick={onBack} className="text-slate-300 hover:text-white hover:bg-white/10">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Այլ խաղեր
          </Button>
          
          <div className="flex items-center gap-4">
            {gameType === 'sprint' && !showResult && (
              <div className="flex items-center gap-1.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3.5 py-1.5 rounded-full font-bold text-sm">
                <Zap className="w-4 h-4 animate-bounce" />
                Սթրիք՝ {streak}
              </div>
            )}
            <div className="flex items-center gap-2 font-bold text-base md:text-lg bg-violet-600/30 text-violet-300 border border-violet-500/40 px-4 py-1.5 rounded-full">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 animate-pulse" />
              Միավոր՝ {score * 10}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* SPRINT GAME (Timed Science/Math Equations) */}
              {gameType === 'sprint' && (
                <Card className="p-6 md:p-10 bg-slate-950/80 border-slate-800 text-slate-100 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-800">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                      initial={{ width: '100%' }}
                      animate={{ width: `${(timeLeft / 15) * 100}%` }}
                      transition={{ duration: 1, ease: 'linear' }}
                      key={timeLeft}
                    />
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-800/60 px-3 py-1 rounded-md">
                      {subject.icon} {subject.name} • Հարց {currentIndex + 1}/{questions.length}
                    </span>
                    <span className={`text-sm font-mono font-extrabold ${timeLeft <= 5 ? 'text-red-400 animate-pulse text-lg' : 'text-orange-400'}`}>
                      ⏱️ {timeLeft}վ
                    </span>
                  </div>

                  <h2 className="text-xl md:text-3xl font-extrabold text-center text-slate-100 leading-snug mb-8">
                    {questions[currentIndex].question}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {questions[currentIndex].options.map((opt: string, i: number) => {
                      const isSelected = selectedAnswer === i
                      const isCorrect = i === questions[currentIndex].correctAnswer
                      const showStatus = selectedAnswer !== null

                      let btnClass = "border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200"
                      if (showStatus) {
                        if (isCorrect) {
                          btnClass = "border-emerald-500 bg-emerald-950/70 text-emerald-300"
                        } else if (isSelected) {
                          btnClass = "border-red-500 bg-red-950/70 text-red-300"
                        } else {
                          btnClass = "border-slate-800 bg-slate-950/40 text-slate-500 opacity-40"
                        }
                      }

                      return (
                        <Button
                          key={i}
                          variant="outline"
                          disabled={selectedAnswer !== null}
                          className={`h-auto py-4 md:py-5 px-5 text-center justify-center font-bold text-base md:text-lg rounded-xl border-2 transition-all duration-200 ${btnClass}`}
                          onClick={() => handleOptionClick(i)}
                        >
                          {opt}
                        </Button>
                      )
                    })}
                  </div>
                </Card>
              )}

              {/* CODE RESCUER (IT & Programming blank filler) */}
              {gameType === 'rescuer' && (
                <Card className="p-6 md:p-10 bg-slate-950/80 border-slate-800 text-slate-100 shadow-2xl">
                  <div className="mb-6 text-left">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet-400 bg-violet-950/50 border border-violet-900/40 px-3 py-1 rounded-md">
                      💻 {subject.name} • Փուլ {currentIndex + 1}/{questions.length}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold mt-3 text-slate-200">
                      {questions[currentIndex].question}
                    </h3>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mb-6 shadow-inner text-left">
                    <div className="bg-slate-950/90 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-red-500/80" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <span className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-xs font-mono text-slate-500">compiler_output_game.sh</span>
                      <div className="w-12" />
                    </div>

                    <pre className="p-5 md:p-6 font-mono text-xs md:text-sm text-green-400 overflow-x-auto leading-relaxed">
                      <code>
                        {questions[currentIndex].code.split('\n').map((line: string, lineIdx: number) => {
                          const hasBlank = line.includes('____')
                          if (hasBlank) {
                            const parts = line.split('____')
                            return (
                              <div key={lineIdx}>
                                <span className="text-slate-500 mr-4 select-none">{lineIdx + 1}</span>
                                <span className="text-slate-300">{parts[0]}</span>
                                <span className="bg-violet-950/60 border-b-2 border-violet-500 px-3 py-0.5 text-violet-300 font-bold font-mono">
                                  {selectedAnswer !== null ? questions[currentIndex].options[selectedAnswer] : " ? "}
                                </span>
                                <span className="text-slate-300">{parts[1]}</span>
                              </div>
                            )
                          }
                          return (
                            <div key={lineIdx}>
                              <span className="text-slate-500 mr-4 select-none">{lineIdx + 1}</span>
                              <span className="text-slate-300">{line}</span>
                            </div>
                          )
                        })}
                      </code>
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {questions[currentIndex].options.map((opt: string, i: number) => {
                      const isSelected = selectedAnswer === i
                      const isCorrect = i === questions[currentIndex].correctAnswer
                      const showStatus = selectedAnswer !== null

                      let btnClass = "border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200"
                      if (showStatus) {
                        if (isCorrect) {
                          btnClass = "border-green-500 bg-green-950/70 text-green-300"
                        } else if (isSelected) {
                          btnClass = "border-red-500 bg-red-950/70 text-red-300"
                        } else {
                          btnClass = "border-slate-800 bg-slate-950/40 text-slate-500 opacity-40"
                        }
                      }

                      return (
                        <Button
                          key={i}
                          variant="outline"
                          disabled={selectedAnswer !== null}
                          className={`h-auto py-4 px-5 text-left justify-start font-mono text-sm md:text-base border-2 rounded-xl transition-all duration-200 ${btnClass}`}
                          onClick={() => handleOptionClick(i)}
                        >
                          <span className="mr-2 text-slate-500 select-none">{i + 1}.</span>
                          {opt}
                        </Button>
                      )
                    })}
                  </div>

                  {selectedAnswer !== null && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-4 p-3 rounded-lg text-sm text-left ${selectedAnswer === questions[currentIndex].correctAnswer ? 'bg-green-950/40 border border-green-900/50 text-green-300' : 'bg-red-950/40 border border-red-900/50 text-red-300'}`}
                    >
                      <strong>Մեկնաբանություն՝</strong> {questions[currentIndex].explanation}
                    </motion.div>
                  )}
                </Card>
              )}

              {/* ANAGRAM WORD SPELLER (Humanities letter assembler) */}
              {gameType === 'speller' && (
                <Card className="p-6 md:p-10 bg-slate-950/80 border-slate-800 text-slate-100 shadow-2xl">
                  <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/50 border border-indigo-900/40 px-3 py-1 rounded-md">
                      🧩 {subject.name} • Բառ {currentIndex + 1}/{questions.length}
                    </span>
                    <span className="text-sm text-slate-400 font-medium">
                      Բառեր՝ {currentIndex + 1} / {questions.length}
                    </span>
                  </div>

                  <SpellerGame 
                    key={currentIndex} 
                    word={questions[currentIndex].word} 
                    hint={questions[currentIndex].hint} 
                    onCorrect={handleSpellerCorrect} 
                  />
                </Card>
              )}
            </motion.div>
          ) : (
            /* GAME COMPLETION SCREEN */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <Card className="p-8 md:p-12 text-center bg-slate-950/80 border-slate-800 text-slate-100 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-600 via-pink-600 to-indigo-600" />
                
                <div className="text-7xl mb-6 animate-bounce">🏆</div>
                <h2 className="text-3xl md:text-4xl font-black text-slate-100 mb-2">Խաղն ավարտվեց!</h2>
                <p className="text-indigo-400 font-bold uppercase tracking-widest text-xs mb-6">
                  {subject.icon} {subject.name}
                </p>
                
                <p className="text-lg md:text-xl text-slate-300 max-w-md mx-auto mb-8 leading-relaxed">
                  Դուք հաջողությամբ ավարտեցիք խաղը և վաստակեցիք <strong className="text-yellow-400 text-2xl font-black px-1">+{score * 10}</strong> միավոր:
                </p>

                <div className="flex gap-4 justify-center flex-wrap">
                  <Button variant="outline" size="lg" onClick={onBack} className="border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800">
                    Այլ խաղեր
                  </Button>
                  <Button size="lg" onClick={handleRestartGame} className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 font-bold text-white shadow-lg">
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Կրկին խաղալ
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
