'use client'

import { ArrowLeft, GraduationCap } from 'lucide-react'
import { Subject } from '@/lib/data/subjects'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function UniversityBook({ subject, onBack }: { subject: Subject; onBack: () => void }) {
  return <div className="max-w-3xl mx-auto"><Button variant="ghost" onClick={onBack} className="mb-4"><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><Card className="p-6 md:p-8"><div className="flex items-center gap-3"><GraduationCap className="w-10 h-10 text-violet-600" /><div><p className="text-sm text-violet-600">Համալսարանական ընթերցարան</p><h1 className="text-2xl font-bold">{subject.icon} {subject.name}</h1></div></div><p className="text-slate-600 mt-6">Այս բաժինը միացնում է դպրոցական հիմքը և ավելի խորքային մտածողությունը։ Կարդա թեմաների ամփոփումները, ապա քննարկիր օրինակները։</p><div className="space-y-4 mt-6">{subject.lessons.map((item) => <article key={item.id} className="border-l-4 border-violet-300 pl-4"><h2 className="font-bold">{item.title}</h2><p className="text-slate-600 mt-1">{item.content[0]}</p><p className="text-sm text-violet-700 mt-2">Հարց՝ ինչպե՞ս կարող ես այս գաղափարը կիրառել իրական կյանքում։</p></article>)}</div></Card></div>
}
