'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Code2, Gamepad2, Timer, Trophy } from 'lucide-react'
import { subjects } from '@/lib/data/subjects'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

const challenges = [
  { title: 'Գումարող ֆունկցիա', task: 'Գրիր sum(a, b) ֆունկցիան, որը վերադարձնում է երկու թվերի գումարը։', starter: 'function sum(a, b) {\n  // գրիր կոդը այստեղ\n}', name: 'sum', tests: [[2, 3, 5], [10, -4, 6], [0, 7, 7]] },
  { title: 'Զույգ թվի ստուգում', task: 'Գրիր isEven(n) ֆունկցիան, որը վերադարձնում է true, եթե թիվը զույգ է։', starter: 'function isEven(n) {\n  // գրիր կոդը այստեղ\n}', name: 'isEven', tests: [[4, true], [7, false], [0, true]] },
  { title: 'Ամենամեծ թիվը', task: 'Գրիր maxOf(a, b) ֆունկցիան, որը վերադարձնում է մեծ թիվը։', starter: 'function maxOf(a, b) {\n  // գրիր կոդը այստեղ\n}', name: 'maxOf', tests: [[4, 9, 9], [12, 3, 12], [-2, -5, -2]] },
]

export function GamesPage({ subjectId, onBack, onPlay }: { subjectId?: string; onBack: () => void; onPlay: (id: string) => void }) {
  const [mode, setMode] = useState<'quiz' | 'code' | 'robot'>('quiz')
  const [level, setLevel] = useState(1)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(30)
  const [code, setCode] = useState(challenges[0].starter)
  const [commands, setCommands] = useState('')
  const [robot, setRobot] = useState({ x: 0, y: 0 })
  const subject = subjects.find((item) => item.id === subjectId)
  const questions = useMemo(() => subject?.examQuestions || [], [subject])
  const challenge = challenges[(level - 1) % challenges.length]

  useEffect(() => {
    if (mode !== 'quiz' || !subjectId || time <= 0) return
    const timer = window.setInterval(() => setTime((value) => value - 1), 1000)
    return () => window.clearInterval(timer)
  }, [mode, subjectId, time])
  useEffect(() => { if (mode === 'quiz' && time === 0) toast.error('Ժամանակը սպառվեց։') }, [mode, time])

  if (!subject) return <div className="max-w-4xl mx-auto p-5"><Button variant="ghost" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" /> Հետ</Button><h1 className="text-3xl font-bold mt-5">Գիտելիքի խաղեր</h1><p className="text-slate-500 mt-1">Ընտրիր առարկա, մակարդակ կամ ծրագրավորման մարտահրավեր։</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">{subjects.map((item) => <button key={item.id} onClick={() => onPlay(item.id)} className={`p-5 rounded-xl text-white text-left bg-gradient-to-r ${item.color} hover:scale-[1.02] transition`}><div className="text-4xl">{item.icon}</div><div className="font-bold text-xl mt-2">{item.name}</div><div className="text-sm text-white/80">Ժամանակով վիկտորինա</div></button>)}<button onClick={() => { setMode('code'); onPlay('informatics') }} className="p-5 rounded-xl text-white text-left bg-gradient-to-r from-slate-700 to-indigo-700"><Code2 className="w-10 h-10" /><div className="font-bold text-xl mt-2">Կոդի լաբորատորիա</div><div className="text-sm text-white/80">Գրիր և փորձարկիր JavaScript</div></button></div></div>

  const answer = (choice: number) => {
    const correct = choice === questions[index].answer
    if (correct) { setScore((value) => value + level * 10); toast.success(`Ճիշտ է։ +${level * 10} միավոր`) } else toast.error('Փորձիր կրկին։')
    if (index + 1 >= questions.length) { toast.success(`Մակարդակ ${level} ավարտված է`); setLevel((value) => Math.min(3, value + 1)); setIndex(0); setTime(Math.max(15, 35 - level * 5)) } else setIndex((value) => value + 1)
  }
  const runCode = () => {
    if (code.length > 2000 || /\b(while|for\s*\(\s*;\s*;|document|window|fetch|localStorage)\b/.test(code)) { toast.error('Կոդը պարունակում է արգելված կամ անվերջ հանգույց։'); return }
    try {
      const fn = new Function(`${code}; return typeof ${challenge.name} === "function" ? ${challenge.name} : null`)()
      if (!fn) throw new Error('Ֆունկցիան չի գտնվել')
      if (challenge.tests.every((test) => fn(...test.slice(0, -1)) === test[test.length - 1])) { toast.success('Բոլոր թեստերն անցան։ +50 միավոր'); setLevel((value) => Math.min(3, value + 1)); setCode(challenges[level % challenges.length].starter) } else toast.error('Որոշ թեստեր չանցան։')
    } catch { toast.error('Կոդի սխալ։ Ստուգիր ֆունկցիայի անունը և շարահյուսությունը։') }
  }
  const runRobot = () => {
    let x = 0; let y = 0
    for (const command of commands.toUpperCase().split(/\s+/)) { if (command === 'UP' || command === 'ՎԵՐ') y--; if (command === 'DOWN' || command === 'ՆԵՐՔԵՎ') y++; if (command === 'RIGHT' || command === 'ԱՋ') x++; if (command === 'LEFT' || command === 'ՁԱԽ') x-- }
    setRobot({ x, y }); if (x === 3 && y === 0) toast.success('Ռոբոտը հասավ նպատակին։ +40 միավոր'); else toast.info(`Ռոբոտի դիրքը՝ (${x}, ${y})`)
  }
  return <div className="max-w-3xl mx-auto p-5"><Button variant="ghost" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" /> Այլ խաղեր</Button><div className="flex flex-wrap gap-2 mt-4"><Button variant={mode === 'quiz' ? 'default' : 'outline'} onClick={() => setMode('quiz')}><Gamepad2 className="w-4 h-4 mr-1" /> Վիկտորինա</Button><Button variant={mode === 'code' ? 'default' : 'outline'} onClick={() => setMode('code')}><Code2 className="w-4 h-4 mr-1" /> Կոդի լաբորատորիա</Button><Button variant={mode === 'robot' ? 'default' : 'outline'} onClick={() => setMode('robot')}>🤖 Ռոբոտ</Button></div>
    {mode === 'quiz' && <Card className="p-6 mt-4"><div className="flex justify-between text-sm text-slate-500"><span>{subject.icon} {subject.name} · Մակարդակ {level}</span><span className="flex items-center gap-1"><Timer className="w-4 h-4" /> {time} վրկ</span></div><h1 className="text-2xl font-bold mt-4">{questions[index].question}</h1><div className="grid gap-3 mt-6">{questions[index].options.map((option, choice) => <Button key={option} variant="outline" className="justify-start h-auto py-3" onClick={() => answer(choice)} disabled={time === 0}>{option}</Button>)}</div><p className="text-sm text-slate-500 mt-5">Հարց {index + 1}/{questions.length} · Միավոր՝ {score}<Trophy className="inline w-4 h-4 ml-1 text-amber-500" /></p></Card>}
    {mode === 'code' && <Card className="p-6 mt-4"><h1 className="text-2xl font-bold"><Code2 className="inline w-6 h-6 mr-2 text-indigo-600" /> {challenge.title}</h1><p className="text-slate-600 mt-2">{challenge.task}</p><Textarea value={code} onChange={(event) => setCode(event.target.value)} className="font-mono min-h-48 mt-5" spellCheck={false} /><Button onClick={runCode} className="mt-4">▶ Գործարկել թեստերը</Button><p className="text-xs text-slate-500 mt-3">DOM-ը, ցանցը և անվերջ ցիկլերը արգելված են։</p></Card>}
    {mode === 'robot' && <Card className="p-6 mt-4"><h1 className="text-2xl font-bold">🤖 Ռոբոտի ուղին</h1><p className="text-slate-600 mt-2">Գրիր հրամաններ բացատով՝ UP, DOWN, LEFT, RIGHT։ Հասցրու ռոբոտին (3, 0) կետին։</p><div className="grid grid-cols-4 gap-1 max-w-xs mt-5">{Array.from({ length: 20 }, (_, cell) => { const x = cell % 4; const y = Math.floor(cell / 4); return <div key={cell} className={`aspect-square rounded border flex items-center justify-center ${robot.x === x && robot.y === y ? 'bg-violet-500 text-white' : x === 3 && y === 0 ? 'bg-emerald-100' : 'bg-slate-50'}`}>{robot.x === x && robot.y === y ? '🤖' : x === 3 && y === 0 ? '⭐' : ''}</div> })}</div><Textarea value={commands} onChange={(event) => setCommands(event.target.value)} placeholder="RIGHT RIGHT RIGHT" className="mt-5" /><Button onClick={runRobot} className="mt-3">Գործարկել հրամանները</Button></Card>}
  </div>
}
