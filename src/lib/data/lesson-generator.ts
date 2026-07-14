import { Lesson } from '../types'

export function generateAdditionalLessons(
  subjectKey: string,
  subjectName: string,
  startIndex: number,
  targetCount: number = 5
): Lesson[] {
  const lessons: Lesson[] = []
  
  const topics = [
    { title: "Ներածություն", prefix: "Հիմնարար գաղափարներ" },
    { title: "Հիմնական հասկացություններ", prefix: "Տեսական հիմքեր" },
    { title: "Գործնական կիրառություն", prefix: "Պրակտիկ վերլուծություն" },
    { title: "Առաջադեմ մեթոդներ", prefix: "Բարդ համակարգեր" },
    { title: "Ապագայի զարգացումներ", prefix: "Նորարարություններ" }
  ]

  const count = Math.max(0, targetCount - startIndex)
  const actualCount = Math.min(count, topics.length)

  for (let i = 0; i < actualCount; i++) {
    const topic = topics[i]
    const lessonTitle = `${topic.title}: ${subjectName}`
    
    lessons.push({
      id: `${subjectKey}-gen-${startIndex + i + 1}`,
      order: startIndex + i + 1,
      title: lessonTitle,
      subtitle: `${topic.prefix} և սկզբունքներ`,
      content: {
        intro: `Այս դասը նվիրված է ${subjectName} առարկայի շրջանակներում ${topic.title.toLowerCase()} թեմային: Մենք կուսումնասիրենք հիմնական դրույթները և ${topic.prefix.toLowerCase()}:`,
        sections: [
          {
            heading: `Տեսական Մաս: ${topic.prefix}`,
            body: `${subjectName} ոլորտում ${topic.title.toLowerCase()} ենթադրում է բազմաթիվ հասկացությունների ճշգրիտ ըմբռնում: Այս փուլում կարևոր է հասկանալ հիմնական կանոնները և մեթոդաբանությունը, որոնք թույլ են տալիս խորապես ընկալել նյութը:`
          },
          {
            heading: `Կիրառական Նշանակություն`,
            body: `Տեսական գիտելիքները միշտ պետք է ամրապնդվեն պրակտիկայով: ${subjectName} առարկայի այս բաժինը անմիջականորեն կիրառվում է իրական խնդիրների լուծման ժամանակ:`,
            example: `Օրինակ, ${topic.prefix.toLowerCase()} կարող են կիրառվել առօրյա խնդիրներում կամ մասնագիտական ծրագրերում:`
          }
        ],
        summary: `Ամփոփելով՝ ${subjectName} առարկայի այս թեման տալիս է հզոր գործիքակազմ հետագա ուսումնասիրությունների համար:`,
        keyTerms: [
          { term: `${subjectName} Սկզբունք`, definition: `Հիմնական կանոն, որը կիրառվում է այս թեմայի շրջանակներում:` }
        ]
      },
      quiz: [
        {
          question: `Ո՞րն է այս դասի հիմնական թեման:`,
          options: [topic.title, 'Այլ թեմա', 'Անհայտ', 'Ոչ մեկը'],
          correctAnswer: 0,
          explanation: `Դասը նվիրված է ${topic.title.toLowerCase()} թեմային:`
        }
      ]
    })
  }
  return lessons
}
