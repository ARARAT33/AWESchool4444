'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Editor, { type Monaco } from '@monaco-editor/react'
import loader from '@monaco-editor/loader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Play, Save, FolderOpen, Terminal, FileCode, Plus, Trash2, X, FilePlus,
  FileEdit, PanelBottom, Check, Cpu, RefreshCw,
} from 'lucide-react'
import { toast } from 'sonner'

export interface IDEFile {
  name: string
  content: string
  language: string
}

const DEFAULT_FILES: IDEFile[] = [
  { name: 'index.html', content: '<!DOCTYPE html>\n<html lang="hy">\n<head>\n  <meta charset="UTF-8">\n  <title>AWESchool</title>\n</head>\n<body>\n  <h1>Hello AWESchool!</h1>\n  <script src="main.js"></script>\n</body>\n</html>', language: 'html' },
  { name: 'main.js', content: "console.log('Hello AWESchool!')\n\nfunction greet(name) {\n  return `Hello, ${name}`\n}\n\nconsole.log(greet('student'))\n", language: 'javascript' },
  { name: 'style.css', content: 'body {\n  font-family: system-ui, sans-serif;\n  background: #0d1117;\n  color: #e6edf3;\n}\n', language: 'css' },
]

function langFromName(name: string): string {
  const ext = name.split('.').pop()?.toLowerCase()
  switch (ext) {
    case 'ts': return 'typescript'
    case 'tsx': return 'typescript'
    case 'js': return 'javascript'
    case 'jsx': return 'javascript'
    case 'html': return 'html'
    case 'css': return 'css'
    case 'json': return 'json'
    case 'py': return 'python'
    default: return 'plaintext'
  }
}

function toMonacoLang(lang: string): string {
  if (lang === 'jsx') return 'javascript'
  return lang
}

export function CodeIDE() {
  const [files, setFiles] = useState<IDEFile[]>(DEFAULT_FILES)
  const [activeFile, setActiveFile] = useState<string>(DEFAULT_FILES[0].name)
  const [openTabs, setOpenTabs] = useState<string[]>([DEFAULT_FILES[0].name])
  const [dirty, setDirty] = useState<Record<string, boolean>>({})
  const [bottomTab, setBottomTab] = useState<'terminal' | 'problems' | 'output'>('terminal')
  const [terminalOutput, setTerminalOutput] = useState('> AWESchool IDE is ready. Type help.\n')
  const [terminalInput, setTerminalInput] = useState('')
  const [problems, setProblems] = useState<string[]>([])
  const [output, setOutput] = useState('')
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [renaming, setRenaming] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [autoSave, setAutoSave] = useState(true)

  const editorRef = useRef<any>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const autosaveTimer = useRef<NodeJS.Timeout | null>(null)

  const currentFile = useMemo(() => files.find((f) => f.name === activeFile), [files, activeFile])

  useEffect(() => {
    loader.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' } })
  }, [])

  const handleBeforeMount = (monaco: Monaco) => {
    monaco.editor.defineTheme('aweschool-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6a9955', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c586c0' },
        { token: 'string', foreground: 'ce9178' },
        { token: 'number', foreground: 'b5cea8' },
        { token: 'type', foreground: '4ec9b0' },
      ],
      colors: {
        'editor.background': '#0d1117',
        'editor.foreground': '#e6edf3',
        'editorLineNumber.foreground': '#484f58',
        'editor.lineHighlightBackground': '#161b22',
        'editorCursor.foreground': '#58a6ff',
        'editor.selectionBackground': '#264f78',
        'editorGutter.background': '#0d1117',
        'editorWidget.background': '#161b22',
        'editorIndentGuide.background1': '#21262d',
        'activityBar.background': '#161b22',
      },
    })
  }

  const handleMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor
    monaco.editor.setTheme('aweschool-dark')
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => saveActive())
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runActive())
  }

  const updateFile = useCallback((name: string, content: string) => {
    setFiles((prev) => prev.map((f) => (f.name === name ? { ...f, content } : f)))
    setDirty((prev) => ({ ...prev, [name]: true }))
  }, [])

  const openFile = (name: string) => {
    setActiveFile(name)
    setOpenTabs((prev) => (prev.includes(name) ? prev : [...prev, name]))
  }

  const closeTab = (name: string) => {
    setOpenTabs((prev) => {
      const next = prev.filter((t) => t !== name)
      if (activeFile === name) setActiveFile(next[next.length - 1] ?? '')
      return next
    })
  }

  const createFile = () => {
    const name = newName.trim()
    if (!name) return
    if (files.some((f) => f.name === name)) {
      toast.error('File already exists')
      return
    }
    const file: IDEFile = { name, content: '', language: langFromName(name) }
    setFiles((prev) => [...prev, file])
    openFile(name)
    setCreating(false)
    setNewName('')
    toast.success('File created')
  }

  const deleteFile = (name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name))
    setOpenTabs((prev) => prev.filter((t) => t !== name))
    if (activeFile === name) setActiveFile('')
    toast.success('File deleted')
  }

  const startRename = (name: string) => {
    setRenaming(name)
    setRenameValue(name)
  }

  const commitRename = () => {
    if (!renaming) return
    const next = renameValue.trim()
    if (!next || next === renaming) {
      setRenaming(null)
      return
    }
    if (files.some((f) => f.name === next)) {
      toast.error('A file with that name exists')
      return
    }
    setFiles((prev) => prev.map((f) => (f.name === renaming ? { ...f, name: next, language: langFromName(next) } : f)))
    setOpenTabs((prev) => prev.map((t) => (t === renaming ? next : t)))
    if (activeFile === renaming) setActiveFile(next)
    setRenaming(null)
    toast.success('Renamed')
  }

  const runActive = () => {
    if (!currentFile) return
    const name = currentFile.name.toLowerCase()
    try {
      if (name.endsWith('.js') || name.endsWith('.jsx') || currentFile.language === 'javascript') {
        const logs: string[] = []
        const originalLog = console.log
        const originalErr = console.error
        const capture = (...args: any[]) => logs.push(args.map(String).join(' '))
        ;(console as any).log = capture
        ;(console as any).error = capture
        try {
          const fn = new Function(currentFile.content)
          fn()
          setOutput(logs.join('\n') || '(no output)')
        } finally {
          console.log = originalLog
          console.error = originalErr
        }
        setProblems([])
        setBottomTab('output')
        setTerminalOutput((prev) => prev + `\n> ${currentFile.name} executed\n${logs.join('\n')}`)
        toast.success('Code executed')
      } else if (name.endsWith('.html')) {
        buildPreview()
        setBottomTab('output')
        toast.success('HTML preview')
      } else if (name.endsWith('.css')) {
        toast.message('CSS needs an HTML preview')
      } else {
        setTerminalOutput((prev) => prev + `\n> ${currentFile.name} saved`)
      }
    } catch (err: any) {
      setProblems([`${currentFile.name}: ${err.message}`])
      setBottomTab('problems')
      setTerminalOutput((prev) => prev + `\n> Error: ${err.message}`)
      toast.error('Code error')
    }
  }

  const buildPreview = () => {
    const html = files.find((f) => f.name.toLowerCase().endsWith('.html'))?.content || ''
    const css = files.find((f) => f.name.toLowerCase().endsWith('.css'))?.content || ''
    const js = files.find((f) => f.name.toLowerCase().endsWith('.js'))?.content || ''
    const doc = html
      .replace('</head>', `<style>${css}</style></head>`)
      .replace('</body>', `<script>${js}</script></body>`)
    const blob = new Blob([doc], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(url)
    if (iframeRef.current) iframeRef.current.src = url
  }

  const saveActive = () => {
    if (!currentFile) return
    setDirty((prev) => ({ ...prev, [currentFile.name]: false }))
    if (currentFile.name.toLowerCase().endsWith('.html')) buildPreview()
    toast.success(`${currentFile.name} saved`)
  }

  useEffect(() => {
    if (!autoSave || !currentFile || !dirty[currentFile.name]) return
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current)
    autosaveTimer.current = setTimeout(() => {
      setDirty((prev) => ({ ...prev, [currentFile.name]: false }))
    }, 1200)
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current)
    }
  }, [autoSave, currentFile, dirty, files])

  const handleTerminal = (cmd: string) => {
    const c = cmd.trim()
    setTerminalOutput((prev) => prev + `\n$ ${cmd}`)
    if (c === 'clear') {
      setTerminalOutput('> ')
    } else if (c === 'ls') {
      setTerminalOutput((prev) => prev + '\n' + files.map((f) => f.name).join('\n'))
    } else if (c === 'cat') {
      setTerminalOutput((prev) => prev + '\nUse: cat <file>')
    } else if (c.startsWith('cat ')) {
      const fname = c.slice(4)
      const file = files.find((f) => f.name === fname)
      setTerminalOutput((prev) => prev + (file ? '\n' + file.content : `\ncat: ${fname}: file not found`))
    } else if (c === 'help') {
      setTerminalOutput((prev) => prev + '\nCommands: ls, cat <file>, clear, help, run, node, npm, echo')
    } else if (c === 'run') {
      runActive()
    } else if (c.startsWith('echo ')) {
      setTerminalOutput((prev) => prev + '\n' + c.slice(5))
    } else if (c === 'node' || c === 'npm') {
      setTerminalOutput((prev) => prev + `\n${c}: this terminal is a virtual simulation`)
    } else if (c) {
      setTerminalOutput((prev) => prev + `\ncommand not found: ${c}`)
    }
    setTerminalInput('')
  }

  const formatCode = () => {
    if (!editorRef.current) return
    editorRef.current.getAction('editor.action.formatDocument')?.run()
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-[#0d1117] text-slate-100">
      <div className="flex items-center gap-2 border-b border-slate-700 bg-[#161b22] px-2 py-1.5">
        <FolderOpen className="h-4 w-4 text-blue-400" />
        <span className="text-sm font-semibold">AWESchool IDE</span>
        <Badge variant="outline" className="hidden border-slate-600 text-[10px] text-slate-400 sm:inline-flex">
          Monaco
        </Badge>
        <div className="ml-auto flex items-center gap-1">
          <Button size="icon" variant="ghost" onClick={() => setCreating(true)} className="h-7 w-7" title="New file">
            <Plus className="h-3.5 w-3.5" />
          </Button>
          <Button size="icon" variant="ghost" onClick={saveActive} className="h-7 w-7" title="Save (Ctrl+S)">
            <Save className="h-3.5 w-3.5" />
          </Button>
          <Button size="icon" variant="ghost" onClick={runActive} className="h-7 w-7 text-green-400" title="Run (Ctrl+Enter)">
            <Play className="h-3.5 w-3.5" />
          </Button>
          <Button size="icon" variant="ghost" onClick={formatCode} className="h-7 w-7" title="Format">
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
          <button
            onClick={() => setAutoSave((v) => !v)}
            className={`rounded px-2 py-1 text-[10px] ${autoSave ? 'bg-green-600/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}
            title="Auto-save"
          >
            AutoSave {autoSave ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex w-44 shrink-0 flex-col border-r border-slate-700 bg-[#161b22]">
          <div className="flex items-center justify-between border-b border-slate-700 px-2 py-1.5">
            <span className="text-xs font-medium text-slate-400">FILES</span>
            <button onClick={() => setCreating(true)} className="text-slate-400 hover:text-white" title="Create">
              <FilePlus className="h-3.5 w-3.5" />
            </button>
          </div>
          {creating && (
            <div className="flex items-center gap-1 border-b border-slate-700 p-1">
              <Input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') createFile()
                  if (e.key === 'Escape') { setCreating(false); setNewName('') }
                }}
                placeholder="file.js"
                className="h-6 border-slate-600 bg-[#0d1117] px-1 text-xs"
              />
              <Button size="icon" variant="ghost" onClick={createFile} className="h-6 w-6"><Check className="h-3 w-3" /></Button>
            </div>
          )}
          <ScrollArea className="flex-1">
            <div className="py-1">
              {files.map((file) => (
                <div key={file.name}>
                  {renaming === file.name ? (
                    <div className="flex items-center gap-1 px-2 py-1">
                      <Input
                        autoFocus
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename()
                          if (e.key === 'Escape') setRenaming(null)
                        }}
                        className="h-6 border-slate-600 bg-[#0d1117] px-1 text-xs"
                      />
                    </div>
                  ) : (
                    <div
                      className={`group flex items-center gap-2 px-2 py-1 text-xs ${
                        activeFile === file.name ? 'bg-[#1f6feb]/30 text-white' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                      onClick={() => openFile(file.name)}
                    >
                      <FileCode className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span className="flex-1 truncate">{file.name}</span>
                      {dirty[file.name] && <span className="h-1.5 w-1.5 rounded-full bg-green-400" />}
                      <div className="hidden gap-1 group-hover:flex">
                        <button onClick={(e) => { e.stopPropagation(); startRename(file.name) }} className="text-slate-500 hover:text-white">
                          <FileEdit className="h-3 w-3" />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); deleteFile(file.name) }} className="text-slate-500 hover:text-red-400">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center border-b border-slate-700 bg-[#161b22]">
            {openTabs.map((tab) => (
              <div
                key={tab}
                className={`group flex items-center gap-1.5 border-r border-slate-700 px-3 py-1.5 text-xs ${
                  activeFile === tab ? 'bg-[#0d1117] text-white' : 'text-slate-400 hover:bg-slate-800'
                }`}
                onClick={() => setActiveFile(tab)}
              >
                <FileCode className="h-3 w-3 text-amber-400" />
                <span>{tab}</span>
                {dirty[tab] && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                <button
                  onClick={(e) => { e.stopPropagation(); closeTab(tab) }}
                  className="ml-1 text-slate-500 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>

          <div className="relative min-h-0 flex-1">
            {currentFile ? (
              <Editor
                theme="aweschool-dark"
                language={toMonacoLang(currentFile.language)}
                path={currentFile.name}
                value={currentFile.content}
                beforeMount={handleBeforeMount}
                onMount={handleMount}
                onChange={(val) => updateFile(currentFile.name, val ?? '')}
                options={{
                  minimap: { enabled: true },
                  fontSize: 13,
                  fontFamily: 'var(--font-geist-mono), monospace',
                  lineNumbers: 'on',
                  renderLineHighlight: 'all',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  padding: { top: 10 },
                  find: { addExtraSpaceOnTop: false },
                }}
                loading={<div className="p-4 text-sm text-slate-400">Editor loading...</div>}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                Select or create a file
              </div>
            )}
          </div>

          <div className="border-t border-slate-700 bg-[#161b22]">
            <Tabs value={bottomTab} onValueChange={(v) => setBottomTab(v as any)}>
              <div className="flex items-center border-b border-slate-700 px-1">
                <TabsList className="h-8 bg-transparent">
                  <TabsTrigger value="terminal" className="gap-1 text-xs">
                    <Terminal className="h-3 w-3" /> Terminal
                  </TabsTrigger>
                  <TabsTrigger value="problems" className="gap-1 text-xs">
                    <Cpu className="h-3 w-3" /> Problems ({problems.length})
                  </TabsTrigger>
                  <TabsTrigger value="output" className="gap-1 text-xs">
                    <PanelBottom className="h-3 w-3" /> Output
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="terminal" className="m-0">
                <ScrollArea className="h-40 p-2 font-mono text-xs">
                  <pre className="whitespace-pre-wrap text-green-400">{terminalOutput}</pre>
                </ScrollArea>
                <div className="flex items-center gap-2 border-t border-slate-700 px-2 py-1">
                  <span className="text-green-400">$</span>
                  <input
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleTerminal(terminalInput) }}
                    className="flex-1 bg-transparent text-xs text-slate-100 outline-none"
                    placeholder="Type a command (help)"
                  />
                </div>
              </TabsContent>
              <TabsContent value="problems" className="m-0">
                <ScrollArea className="h-40 p-2 font-mono text-xs">
                  {problems.length === 0 ? (
                    <p className="text-slate-500">No problems.</p>
                  ) : (
                    problems.map((p, i) => <div key={i} className="text-red-400">{p}</div>)
                  )}
                </ScrollArea>
              </TabsContent>
              <TabsContent value="output" className="m-0">
                <ScrollArea className="h-40 p-2 font-mono text-xs">
                  {previewUrl ? (
                    <iframe ref={iframeRef} src={previewUrl} className="h-36 w-full rounded border border-slate-700 bg-white" title="preview" />
                  ) : (
                    <pre className="whitespace-pre-wrap text-slate-300">{output || 'Run a JS/HTML file to see output.'}</pre>
                  )}
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
