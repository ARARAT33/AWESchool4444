const fs = require('fs');
const file = 'src/lib/data/lesson-generator.ts';
let code = fs.readFileSync(file, 'utf8');

const startIdx = code.indexOf('export function generateAdditionalLessons');
if (startIdx > -1) {
    const newFunc = `export function generateAdditionalLessons(subjectId: string, subjectName: string, category: string, startIndex: number, count: number): Lesson[] {
  const lessons: Lesson[] = []
  
  const concepts = [
    'Ներածություն և Հիմնարար Գաղափարներ',
    'Առաջնային Տեսություններ',
    'Մեթոդոլոգիա և Գործիքներ',
    'Պատմական Զարգացում',
    'Ժամանակակից Կիրառություններ',
    'Գործնական Խնդիրների Լուծում',
    'Խորացված Անալիզ',
    'Միջդիսցիպլինար Կապեր',
    'Նորարարություններ և Ապագա',
    'Համապարփակ Ամփոփում'
  ];

  for (let i = 0; i < count; i++) {
    const order = startIndex + i + 1;
    const step = (i % concepts.length);
    const cycle = Math.floor(i / concepts.length);
    const cycleText = cycle > 0 ? \` (Մակարդակ \${cycle + 1})\` : '';
    const currentConcept = concepts[step];
    
    lessons.push({
      id: \`\${subjectId}-\${order}\`,
      order,
      title: \`\${currentConcept}\${cycleText}\`,
      subtitle: \`Դաս \${order}: \${subjectName} - \${currentConcept}\`,
      duration: 10 + (i % 5),
      icon: '📚',
      content: {
        intro: \`Բարի գալուստ '\${subjectName}' առարկայի \${order}-րդ դաս: Այս դասում մենք կուսումնասիրենք \${currentConcept.toLowerCase()} և դրա կարևորությունը:\`,
        sections: [
          {
            heading: 'Տեսական Հիմքեր',
            body: \`Յուրաքանչյուր գիտության մեջ, այդ թվում \${subjectName}ում, կարևոր է հասկանալ բազային սկզբունքները: Այս բաժինը տրամադրում է \${currentConcept.toLowerCase()}-ի համար անհրաժեշտ տեսական հենք:\`,
            visual: { type: 'illustration', emoji: '🧠', description: 'Գիտելիքի կառուցում' }
          },
          {
            heading: 'Գործնական Օրինակներ',
            body: \`Տեսությունը ամրապնդելու համար անհրաժեշտ է այն կիրառել պրակտիկայում: \${subjectName} մասնագետները ամեն օր հանդիպում են նմանատիպ մարտահրավերների:\`,
            example: \`Դիտարկենք մի իրավիճակ, որտեղ \${currentConcept}ը օգնում է խնայել ժամանակ և ռեսուրսներ:\`
          }
        ],
        funFact: \`\${subjectName} ոլորտում անընդհատ տեղի են ունենում նոր բացահայտումներ, որոնք փոխում են մեր պատկերացումները աշխարհի մասին:\`,
        summary: \`Ամփոփելով՝ \${currentConcept}ը կենսական նշանակություն ունի \${subjectName} առարկայի ամբողջական ընկալման համար: Հաջորդ դասին մենք կկառուցենք այս գիտելիքների վրա:\`
      },
      quiz: [
        {
          question: \`Ի՞նչն էր այս դասի հիմնական շեշտադրումը:\`,
          options: [currentConcept, 'Այլ թեմա', 'Ոչ մեկը', 'Նախորդ դասի կրկնություն'],
          correctAnswer: 0,
          explanation: \`Այս դասը նվիրված էր \${currentConcept}-ին:\`
        },
        {
          question: \`Ինչո՞ւ է տեսական հիմքը կարևոր \${subjectName}ում:\`,
          options: ['Այն օգնում է կիրառել գիտելիքը գործնականում', 'Այն պարտադիր չէ', 'Միայն քննությունների համար է', 'Ժամանակի կորուստ է'],
          correctAnswer: 0,
          explanation: 'Տեսությունը պրակտիկայի հիմքն է:'
        }
      ]
    })
  }

  return lessons
}
`
    fs.writeFileSync(file, code.substring(0, startIdx) + newFunc);
    console.log("Rewrote generateAdditionalLessons completely");
}
