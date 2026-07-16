'use client'

import { ArrowLeft, BookOpen, Lightbulb, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function GuidesPage({ onBack }: { onBack: () => void }) {
  return <div className="min-h-screen max-w-3xl mx-auto p-4 md:p-8"><Button variant="ghost" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><h1 className="text-3xl font-bold mt-5">Ինչպես սովորել AWESchool-ում</h1><div className="grid gap-4 mt-6"><Card className="p-5"><BookOpen className="text-violet-600 mb-2" /><h2 className="font-bold">1. Ընտրիր առարկա</h2><p className="text-slate-600 mt-1">Դասերը դասավորված են առաջընթացի հերթականությամբ։ Ավարտիր նախորդ դասը՝ հաջորդը բացելու համար։</p></Card><Card className="p-5"><Target className="text-emerald-600 mb-2" /><h2 className="font-bold">2. Պահպանիր օրական նպատակը</h2><p className="text-slate-600 mt-1">Ամեն օր սովորիր առնվազն մեկ կարճ դաս և հետևիր քո շղթային։</p></Card><Card className="p-5"><Lightbulb className="text-amber-500 mb-2" /><h2 className="font-bold">3. Ստուգիր գիտելիքը</h2><p className="text-slate-600 mt-1">Դասից հետո անցիր փոքրիկ քննությունը, հավաքիր միավորներ և բացիր նվաճումներ։</p></Card></div></div>
}
