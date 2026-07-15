import { Lesson } from '../types'

export const physicalEducationLessons: Lesson[] = [
  { id: 'physical-education-1', title: 'Ֆիզկուլտուրայի ներածություն', content: 'Ֆիզիկական կուլտուրան առողջ ապրելակերպի հիմքն է։ Սպորտ և վարժություններ։', duration: 45, difficulty: 'beginner', order: 1 },
  { id: 'physical-education-2', title: 'Մարմնամարզություն', content: 'Հիմնական վարժություններ, ձգումներ, ուժեղացում։', duration: 50, difficulty: 'beginner', order: 2 },
  { id: 'physical-education-3', title: 'Աթլետիկա', content: 'Վազք, ցատկ, նետում։ Թեթև աթլետիկայի տեսակներ։', duration: 50, difficulty: 'intermediate', order: 3 },
  { id: 'physical-education-4', title: 'Սպորտային խաղեր', content: 'Ֆուտբոլ, բասկետբոլ, վոլեյբոլ։ Խաղի կանոններ։', duration: 55, difficulty: 'intermediate', order: 4 },
  { id: 'physical-education-5', title: 'Լող և ջրային սպորտ', content: 'Լողի տեխնիկա, անվտանգություն ջրում։', duration: 50, difficulty: 'intermediate', order: 5 },
  { id: 'physical-education-6', title: 'Առողջություն և սննդաբանություն', content: 'Առողջ սննդակարգ, վիտամիններ, ռեժիմ։', duration: 55, difficulty: 'advanced', order: 6 },
  { id: 'physical-education-7', title: 'Օլիմպիական խաղեր', content: 'Օլիմպիական շարժման պատմություն և ավանդույթներ։', duration: 60, difficulty: 'advanced', order: 7 },
]
