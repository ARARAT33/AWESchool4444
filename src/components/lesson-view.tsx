'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useParams, useRouter } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  ArrowLeft, ArrowRight, Play, Check, Lightbulb, Star, Bookmark, Trophy, Lock,
} from 'lucide-react'
import { toast } from 'sonner'
import { getLesson, getNextLesson, getPrevLesson } from '@/lib/data/lessons'
import { useProgressStore } from '@/lib/store/progress'
import { useAiConfig } from '@/lib/ai/use-ai-config'

const MonacoEditor = dynamic(() => import('@monaco-editor/react').then((m) => m.default), {
  ssr: false,
  loading: () => <div className="p-4 text-sm text-muted-foreground">Editor loading...</div>,
})

function toMonacoLang(lang: string): string {
  if (lang === 'jsx') return 'javascript'
  return lang
}

export function LessonView() {
  const params = useParams()
  const router = useRouter()
  const lessonId = params.lessonId as string

  const found = getLesson(lessonId)
  const progress = useProgressStore()
  const { currentSteps } = useAiConfig()

  const [code, setCode] = useState(found?.lesson.exercise ?? '')
  const [output, setOutput] = useState('')
  const [hint, setHint] = useState('')
  const [hintLoading, setHintLoading] = useState(false)
  const [attempts, setAttempts] = useState(1)
  const startTimer = useRef(Date.now())

  useEffect(() => {
    if (found) {
      setCode(found.lesson.exercise)
      setOutput('')
      setHint('')
      setAttempts(1)
      startTimer.current = Date.now()
      progress.addRecentlyViewed(found.lesson.id)
    }
  }, [lessonId])

  const isCompleted = progress.isLessonCompleted(lessonId)
  const isUnlocked = found
    ? progress.isLessonUnlocked(found.lesson.id, found.lesson.prerequisites)
    : true
  const next = useMemo(() => getNextLesson(lessonId), [lessonId])
  const prev = useMemo(() => getPrevLesson(lessonId), [lessonId])

  if (!found) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-muted-foreground">Lesson not found.</p>
        <Button onClick={() => router.push('/lessons')}>Back to lessons</Button>
      </div>
    )
  }

  const { module, lesson } = found

  const runCode = () => {
    const logs: string[] = []
    const origLog = console.log
    const origErr = console.error
    const cap = (...a: any[]) => logs.push(a.map(String).join(' '))
    ;(console as any).log = cap
    ;(console as any).error = cap
    try {
      // eslint-disable-next-line no-new-func
      new Function(code)()
      setOutput(logs.join('\n') || '(no output)')
      toast.success('Code executed')
    } catch (err: any) {
      setOutput('Error: ' + err.message)
      toast.error('Error')
    } finally {
      console.log = origLog
      console.error = origErr
    }
  }

  const checkSolution = () => {
    if (lesson.solution.trim() === code.trim()) {
      finishLesson()
    } else {
      setAttempts((a) => a + 1)
      toast.message('Not matching the solution yet. Try or view a hint.')
    }
  }

  const finishLesson = () => {
    if (progress.isLessonCompleted(lesson.id)) {
      toast.success('Already completed')
      return
    }
    progress.completeLesson(lesson.id, lesson.points, attempts)
    const seconds = Math.round((Date.now() - startTimer.current) / 1000)
    progress.addStudyTime(seconds)
    toast.success(`Lesson completed! +${lesson.points} points`)
  }

  const askHint = async () => {
    if (!currentSteps || currentSteps.length === 0) {
      setHint('Tip: connect your AI API key in Settings to get a hint.\n\nTask: ' + lesson.exercise.trim().slice(0, 140))
      return
    }
    setHintLoading(true)
    setHint('')
    try {
      const turns = [
        { role: 'system' as const, content: 'You are the AWESchool tutor. Give a short, guiding hint (with spoilers) without revealing the full answer. Respond in Armenian.' },
        { role: 'user' as const, content: `Lesson: ${lesson.title}\nDescription: ${lesson.description}\nTask: ${lesson.exercise}` },
      ]
      let acc = ''
      const { streamWithFallback } = await import('@/lib/ai/engine')
      await streamWithFallback(currentSteps, turns, {
        onDelta: (d) => { acc += d; setHint(acc) },
      })
    } catch {
      setHint('Could not fetch a hint. Check your API key.')
    } finally {
      setHintLoading(false)
    }
  }

  const difficultyColor = lesson.difficulty === 'easy' ? 'bg-green-500/15 text-green-600' : lesson.difficulty === 'medium' ? 'bg-amber-500/15 text-amber-600' : 'bg-red-500/15 text-red-600'
  const difficultyLabel = lesson.difficulty === 'easy' ? 'Easy' : lesson.difficulty === 'medium' ? 'Medium' : 'Hard'

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Button variant="ghost" size="icon" onClick={() => router.push('/lessons')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">{module.icon}</span>
            <h1 className="truncate text-lg font-bold">{lesson.title}</h1>
            <Badge className={difficultyColor}>{difficultyLabel}</Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">{module.title} · {lesson.points} pts · ~{lesson.duration} min</p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => progress.toggleBookmark(lesson.id)} title="Bookmark">
            <Bookmark className={`h-4 w-4 ${progress.bookmarks.includes(lesson.id) ? 'fill-current text-primary' : ''}`} />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => progress.toggleFavorite(lesson.id)} title="Favorite">
            <Star className={`h-4 w-4 ${progress.favoriteLessons.includes(lesson.id) ? 'fill-current text-yellow-500' : ''}`} />
          </Button>
          {isCompleted && <Badge className="bg-green-500/15 text-green-600 gap-1"><Check className="h-3 w-3" /> Done</Badge>}
        </div>
      </header>

      {!isUnlocked && (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <Lock className="h-10 w-10 text-muted-foreground" />
          <p className="font-medium">This lesson is locked</p>
          <p className="text-sm text-muted-foreground">Complete the previous lessons to unlock it.</p>
          <Button onClick={() => router.push('/lessons')}>Go back</Button>
        </div>
      )}

      {isUnlocked && (
        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
          <ScrollArea className="border-r border-border">
            <article className="prose prose-sm dark:prose-invert max-w-none px-6 py-5">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '')
                    return match ? (
                      <SyntaxHighlighter style={oneDark} language={match[1]} PreTag="div" customStyle={{ borderRadius: 8, fontSize: 12 }}>
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>{children}</code>
                    )
                  },
                }}
              >
                {lesson.content}
              </ReactMarkdown>
            </article>
          </ScrollArea>

          <div className="flex min-h-0 flex-col">
            <div className="flex items-center gap-2 border-b border-border px-4 py-2">
              <span className="text-sm font-medium">Practical task</span>
              <div className="ml-auto flex gap-1">
                <Button size="sm" variant="outline" onClick={askHint} disabled={hintLoading} className="gap-1">
                  <Lightbulb className="h-3.5 w-3.5" /> {hintLoading ? 'Loading...' : 'Hint'}
                </Button>
                <Button size="sm" variant="secondary" onClick={runCode} className="gap-1">
                  <Play className="h-3.5 w-3.5" /> Run
                </Button>
                <Button size="sm" onClick={checkSolution} className="gap-1">
                  <Check className="h-3.5 w-3.5" /> Check
                </Button>
              </div>
            </div>

            <div className="min-h-0 flex-1">
              <MonacoEditor
                theme="vs-dark"
                language={toMonacoLang(lesson.language)}
                value={code}
                onChange={(v) => setCode(v ?? '')}
                options={{ minimap: { enabled: false }, fontSize: 13, automaticLayout: true, scrollBeyondLastLine: false, tabSize: 2 }}
              />
            </div>

            <div className="border-t border-border p-3">
              <p className="mb-1 text-xs font-medium text-muted-foreground">Output</p>
              <pre className="max-h-24 overflow-auto whitespace-pre-wrap rounded bg-muted p-2 font-mono text-xs">{output || '—'}</pre>
              {hint && (
                <div className="mt-2 rounded border border-amber-500/30 bg-amber-500/10 p-2 text-xs">
                  <span className="font-medium text-amber-600">Hint: </span>{hint}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="flex items-center justify-between border-t border-border px-4 py-2">
        <Button variant="ghost" size="sm" disabled={!prev} onClick={() => prev && router.push(`/lessons/${prev.id}`)} className="gap-1">
          <ArrowLeft className="h-4 w-4" /> Previous
        </Button>
        {!isCompleted && isUnlocked && (
          <Button size="sm" onClick={finishLesson} className="gap-1">
            <Trophy className="h-4 w-4" /> Complete lesson
          </Button>
        )}
        <Button variant="ghost" size="sm" disabled={!next} onClick={() => next && router.push(`/lessons/${next.id}`)} className="gap-1">
          Next <ArrowRight className="h-4 w-4" />
        </Button>
      </footer>
    </div>
  )
}
