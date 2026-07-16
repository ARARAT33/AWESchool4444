'use client'

import { useMemo, useState } from 'react'
import { BookOpen, GraduationCap, Search } from 'lucide-react'
import { subjects } from '@/lib/data/subjects'
import { useProgressStore } from '@/lib/store/progress'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function SubjectGrid({ onSelectSubject, onSelectLesson, onSelectUniversity }: {
  onSelectSubject: (id: string) => void
  onSelectLesson: (subjectId: string, lessonId: string) => void
  onSelectUniversity: (subjectId: string) => void
}) {
  const [search, setSearch] = useState('')
  const completed = useProgressStore((state) => state.completedLessons)
  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return subjects.filter((subject) => !query || subject.name.toLocaleLowerCase().includes(query) || subject.lessons.some((item) => item.title.toLocaleLowerCase().includes(query)))
  }, [search])
  return <section className="max-w-6xl mx-auto">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-800">Առարկաներ</h2>
        <p className="text-sm text-slate-500">Ընտրիր թեմա և առաջ շարժվիր քո տեմպով</p>
      </div>
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Փնտրել դաս կամ առարկա…" className="pl-9 bg-white/80" />
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {filtered.map((subject) => {
        const done = subject.lessons.filter((item) => (completed[item.id] ?? 0) >= 60).length
        return <Card key={subject.id} className="overflow-hidden bg-white/85 hover:shadow-lg transition-shadow">
          <button onClick={() => onSelectSubject(subject.id)} className={`w-full text-left p-5 bg-gradient-to-r ${subject.color} text-white`}>
            <div className="flex justify-between items-start"><span className="text-4xl">{subject.icon}</span><span className="text-sm bg-white/20 rounded-full px-2 py-1">{done}/{subject.lessons.length}</span></div>
            <h3 className="text-xl font-bold mt-3">{subject.name}</h3><p className="text-sm text-white/85 mt-1">{subject.description}</p>
          </button>
          <div className="p-3 space-y-2">
            {subject.lessons.filter((item) => !search || item.title.toLocaleLowerCase().includes(search.toLocaleLowerCase())).slice(0, 2).map((item) => <button key={item.id} onClick={() => onSelectLesson(subject.id, item.id)} className="w-full flex items-center gap-2 p-2 text-sm rounded hover:bg-violet-50 text-left"><span>{item.icon}</span><span className="flex-1 truncate">{item.title}</span>{(completed[item.id] ?? 0) >= 60 && <span className="text-emerald-600">✓</span>}</button>)}
            <div className="flex gap-2 pt-1"><Button size="sm" variant="outline" className="flex-1" onClick={() => onSelectSubject(subject.id)}><BookOpen className="w-4 h-4 mr-1" /> Դասեր</Button><Button size="sm" variant="ghost" onClick={() => onSelectUniversity(subject.id)} title="Համալսարանական ընթերցարան"><GraduationCap className="w-4 h-4" /></Button></div>
          </div>
        </Card>
      })}
    </div>
    {filtered.length === 0 && <p className="text-center py-10 text-slate-500">Ոչինչ չգտնվեց։ Փորձիր այլ բառ։</p>}
  </section>
}
