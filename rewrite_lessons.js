const fs = require('fs');

const file = 'src/lib/data/lesson-generator.ts';
let code = fs.readFileSync(file, 'utf8');

// I will just replace the `else` block in generateAdditionalLessons
const startIdx = code.indexOf('} else {');
const endIdx = code.indexOf('return lessons', startIdx);

if (startIdx > -1 && endIdx > -1) {
    const newElse = `} else {
      const titleSuffix = i >= 3 ? \` - Մաս \${Math.floor(i / 3) + 1}\` : '';
      const step = (i % 5) + 1;
      const concepts = ['Ներածություն', 'Հիմունքներ', 'Զարգացում', 'Անալիզ', 'Կիրառություններ'];
      const currentConcept = concepts[i % concepts.length];
      
      lessons.push({
        id: \`\${subjectId}-\${order}\`,
        order,
        title: \`\${currentConcept} (\${subjectName})\${titleSuffix}\`,
        subtitle: \`Դաս \${order}: \${subjectName} առարկայի ուսումնասիրություն\`,
        duration: 8 + (i % 3),
        icon: '📚',
        content: {
          intro: \`Այս դասում մենք կուսումնասիրենք \${subjectName} առարկայի \${currentConcept.toLowerCase()}ը:\`,
          sections: [
            {
              heading: 'Տեսական մաս',
              body: \`\${subjectName} առարկայի կարևորագույն բաղադրիչներից է այս բաժինը: Այստեղ խորանում ենք \${currentConcept.toLowerCase()}-ի մեջ, հասկանալու համար դրա դերը և նշանակությունը:\`,
              visual: { type: 'illustration', emoji: '💡', description: 'Գաղափար' }
            },
            {
              heading: 'Գործնական կիրառություն',
              body: \`Տեսական գիտելիքները պետք է կիրառվեն գործնականում: \${subjectName} առարկայի այս դասը ցույց է տալիս, թե ինչպես են մասնագետները օգտագործում այս մեթոդները:\`,
              example: \`Իրական կյանքում \${subjectName}-ն օգնում է լուծել կոնկրետ խնդիրներ:\`
            }
          ],
          funFact: \`\${subjectName} ոլորտում ամեն օր նոր բացահայտումներ են արվում:\`,
          summary: \`Ամփոփելով՝ այս դասը (\${currentConcept}) մեզ ավելի մոտեցրեց \${subjectName} առարկայի ամբողջական ընկալմանը:\`
        },
        quiz: [
          {
            question: \`Ո՞րն է այս դասի հիմնական թեման:\`,
            options: [\`\${currentConcept}\`, 'Այլ թեմա', 'Չի նշվել', 'Անկապ թեմա'],
            correctAnswer: 0,
            explanation: \`Դասի թեման էր \${currentConcept}:\`
          },
          {
            question: \`Ինչո՞ւ է պետք ուսումնասիրել \${subjectName}:\`,
            options: ['Ժամանակ սպանելու', 'Գիտելիքներ ձեռք բերելու համար', 'Անիմաստ է', 'Չգիտեմ'],
            correctAnswer: 1,
            explanation: 'Գիտելիքներ ձեռք բերելու համար:'
          }
        ]
      })
    }
  }
  `;
    const newCode = code.substring(0, startIdx) + newElse + code.substring(endIdx);
    fs.writeFileSync(file, newCode);
    console.log("Rewrote lesson generator.");
}
