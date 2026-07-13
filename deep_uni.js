const fs = require('fs');

const file = 'src/components/university-book.tsx';
let code = fs.readFileSync(file, 'utf8');

const startIdx = code.indexOf('function generateBookChapters(subject: Subject): BookChapter[] {');
const endIdx = code.indexOf('export function UniversityBook', startIdx);

if (startIdx > -1 && endIdx > -1) {
    const newFunc = `
function generateBookChapters(subject: Subject): BookChapter[] {
  const chapters: BookChapter[] = []
  const lessons = subject.lessons || []
  
  const totalChapters = 10
  const lessonsPerChapter = Math.max(1, Math.ceil(lessons.length / totalChapters))

  for (let ch = 0; ch < totalChapters; ch++) {
    const chapterLessons = lessons.slice(ch * lessonsPerChapter, (ch + 1) * lessonsPerChapter)
    if (chapterLessons.length === 0 && ch > 0) break

    const chapterTitle = chapterLessons[0] 
      ? \`\${chapterLessons[0].title.split(' ')[0]} Գիտություն և Բարձրագույն Հետազոտություն\` 
      : \`\${subject.name} — Գլուխ \${ch + 1}\`

    const pages: BookPage[] = []

    for (let p = 0; p < 12; p++) {
      const lessonForPage = chapterLessons[p % Math.max(1, chapterLessons.length)] || lessons[0];
      const sectionHeading = lessonForPage?.title || subject.name;
      
      const content: string[] = [
        \`\${sectionHeading}: Ֆունդամենտալ Անալիզ և Համապարփակ Տեսություն - Մակարդակ \${p + 1}\`,
        \`Այս բարդացված գլուխը ուսումնասիրում է \${subject.name} առարկայի խորքային և ամենավիճահարույց պարադիգմները, որոնք հանդիսանում են միջազգային ակադեմիական և գիտական հանրության ժամանակակից քննարկումների առանցքը:\`,
        \`Մենք դիտարկում ենք ոչ միայն զուտ էմպիրիկ տվյալների վերլուծությունը, այլև մետատեսական հիմնախնդիրները, հայեցակարգային բացերը և պարադոքսները, որոնք թելադրում են \${sectionHeading}-ի զարգացման անկանխատեսելի հետագիծը վերջին տասնամյակներում:\`,
        \`Բարդագույն մաթեմատիկական, վիճակագրական, տրամաբանական և քվանտային մոդելավորման միջոցով աշխարհի առաջատար մասնագետները կարողանում են մեկուսացնել խիստ անկախ փոփոխականները, նվազեցնել էնտրոպիան և ճշգրտորեն գնահատել համակարգի ընդհանուր վարքագիծը խիստ միկրո և մակրո մակարդակներում:\`,
        \`Գործնական և արդյունաբերական աննախադեպ կիրառություններում (ինչպես օրինակ՝ նեյրոնային գլոբալ ցանցերի օպտիմիզացիան, բարդագույն մոլեկուլային ու կենսաբանական սինթեզը կամ մակրոտնտեսական գլոբալ ճգնաժամերի կանխատեսումները) այս հզոր ֆորմալիզմը թույլ է տալիս գտնել էլեգանտ և օպտիմալ լուծումներ, որոնք նախկինում համարվում էին անհնարին և գիտաֆանտաստիկայի ժանրից:\`,
        \`Վերջին հետազոտությունները ցույց են տալիս, որ այս ուղղության զարգացումը կարող է հանգեցնել տեխնոլոգիական սինգուլյարության՝ ամբողջովին փոխելով մարդկության կյանքի որակը և գոյատևման հնարավորությունները ապագայում:\`
      ];

      const keyPoints: string[] = [
        \`\${sectionHeading}ի էպիստեմոլոգիական և գոնթոլոգիական հիմքերը\`,
        \`Բազմաչափ կոմպլեքս համակարգերի դինամիկ մոդելավորում\`,
        \`Ոչ գծային դինամիկա, ֆրակտալներ և քաոսի տեսություն\`,
        \`Բարձրագույն մաթեմատիկական ապարատի կիրառություն դիսկրետ խնդիրներում\`,
        \`Քվանտային էֆեկտների ազդեցությունը մակրոհամակարգերի վրա\`
      ];

      const formulas: string[] = [
        \`f(x) = \\\\int_{-\\\\infty}^{\\\\infty} e^{-st} \\\\phi(t) \\\\, dt \\\\approx \\\\sum_{n=0}^{N} c_n P_n(x)\`,
        \`\\\\nabla \\\\times \\\\mathbf{E} = -\\\\frac{\\\\partial \\\\mathbf{B}}{\\\\partial t} \\\\implies \\\\nabla^2 \\\\mathbf{E} = \\\\mu_0 \\\\epsilon_0 \\\\frac{\\\\partial^2 \\\\mathbf{E}}{\\\\partial t^2}\`,
        \`S = -k_B \\\\sum_{i} P_i \\\\ln P_i\`,
        \`\\\\hat{H}\\\\Psi = i\\\\hbar\\\\frac{\\\\partial\\\\Psi}{\\\\partial t}\`
      ];

      pages.push({
        number: p + 1,
        title: \`Էջ \${p + 1}: \${sectionHeading}ի Խորացված Դիտարկում\`,
        content,
        keyPoints,
        formulas: p % 2 === 0 ? formulas : undefined
      })
    }

    const test: BookTest = {
      passThreshold: 75, // 75% for extra challenge
      questions: [
        {
          question: \`Ո՞ր պնդումն է լավագույնս նկարագրում \${subject.name}ի ժամանակակից ակադեմիական պարադիգմի բարդությունը:\`,
          options: [
            \`Այն հիմնված է կոմպլեքս համակարգերի վերլուծության, ոչ գծային դինամիկայի և մետատեսական մոդելների վրա:\`,
            \`Այն բացառապես հրաժարվում է բարձրագույն մաթեմատիկական ապարատից հօգուտ պարզ տրամաբանության:\`,
            \`Այն վերաբերում է միայն էմպիրիկ դիտարկումներին՝ ամբողջովին անտեսելով տեսական հենքը:\`,
            \`Այն սահմանափակվում է միայն սկզբնական, դարերով հայտնի հասկացություններով և չի զարգանում:\`
          ],
          correctAnswer: 0,
          explanation: \`Ակադեմիական բարձրագույն մակարդակում այն պահանջում է խորը անալիզ, ոչ գծային մոդելավորում և բազմաչափ վերլուծություն:\`,
          difficulty: 'advanced'
        },
        {
          question: \`Ինչպե՞ս է մետատեսական անալիզը և անկախ փոփոխականների մեկուսացումը օգնում \${subject.name}ի ուսումնասիրության մեջ:\`,
          options: [
            \`Այն ժամանակի անիմաստ վատնում է և չի տալիս ոչ մի գործնական արդյունք:\`,
            \`Թույլ է տալիս ճշգրտորեն գնահատել համակարգի ընդհանուր և անկանխատեսելի վարքագիծը միկրո և մակրո մակարդակներում:\`,
            \`Այն պարզեցնում է ցանկացած գլոբալ խնդիր մինչև առաջին դասարանի տարրական թվաբանական գործողություններ:\`,
            \`Ամբողջովին կանգնեցնում է հետազոտությունը իր անհաղթահարելի բարդության պատճառով:\`
          ],
          correctAnswer: 1,
          explanation: \`Մետատեսական մոտեցումը ապահովում է համապարփակ և հզոր հայացք համակարգին, թույլ տալով հասկանալ դրա ներքին, թաքնված դինամիկան:\`,
          difficulty: 'advanced'
        },
        {
          question: \`Ի՞նչ կարող է լինել \${subject.name}ի ոլորտում նորագույն տեխնոլոգիաների կիրառման վերջնական արդյունքներից մեկը:\`,
          options: [
            \`Տեխնոլոգիական լճացում և գիտելիքի կորուստ\`,
            \`Տեխնոլոգիական սինգուլյարություն և կյանքի որակի ամբողջական փոխակերպում\`,
            \`Ոլորտի ամբողջական անտեսում արդյունաբերության կողմից\`,
            \`Վերադարձ դեպի միջնադարյան մեթոդներ\`,
          ],
          correctAnswer: 1,
          explanation: \`Տեքստում նշվում է, որ վերջին հետազոտությունների զարգացումը կարող է հանգեցնել տեխնոլոգիական սինգուլյարության և էապես բարձրացնել կյանքի որակը:\`,
          difficulty: 'advanced'
        }
      ]
    }

    chapters.push({
      number: ch + 1,
      title: chapterTitle,
      pages,
      test
    })
  }

  return chapters
}

`;
    fs.writeFileSync(file, code.substring(0, startIdx) + newFunc + code.substring(endIdx));
    console.log("Rewrote generateBookChapters depth");
} else {
    console.log("Indexes not found", startIdx, endIdx);
}
