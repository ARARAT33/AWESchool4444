'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Play, Save, FolderOpen, Terminal, FileCode, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

const DEFAULT_FILES = [
  { name: 'main.js', content: 'console.log("Hello AWESchool!");\n', language: 'javascript' },
  { name: 'style.css', content: 'body { font-family: sans-serif; }\n', language: 'css' },
  { name: 'index.html', content: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>', language: 'html' },
]

export function CodeIDE() {
  const [files, setFiles] = useState(DEFAULT_FILES)
  const [activeFile, setActiveFile] = useState(DEFAULT_FILES[0].name)
  const [terminalOutput, setTerminalOutput] = useState('> Կոդը պատրաստ է\n')
  const [terminalInput, setTerminalInput] = useState('')

  const currentFile = files.find((f) => f.name === activeFile)

  const handleFileChange = (name: string, content: string) => {
    setFiles((prev) => prev.map((f) => (f.name === name ? { ...f, content } : f)))
  }

  const handleCreateFile = () => {
    const name = prompt('Նոր ֆայլի անուն (օրինակ՝ app.js):')
    if (name && !files.some((f) => f.name === name)) {
      setFiles((prev) => [...prev, { name, content: '', language: 'javascript' }])
      setActiveFile(name)
    }
  }

  const handleDeleteFile = (name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name))
    if (activeFile === name) {
      setActiveFile(files[0]?.name || '')
    }
  }

  const handleRunCode = () => {
    if (!currentFile) return
    try {
      if (currentFile.name.endsWith('.js')) {
        const logs: string[] = []
        const originalLog = console.log
        console.log = (...args) => logs.push(args.join(' '))
        eval(currentFile.content)
        console.log = originalLog
        setTerminalOutput((prev) => prev + '\n> ' + currentFile.name + '\n' + (logs.join('\n') || '(output empty)'))
      } else if (currentFile.name.endsWith('.html')) {
        setTerminalOutput((prev) => prev + '\n> HTML preview would open here')
      } else {
        setTerminalOutput((prev) => prev + '\n> ' + currentFile.name + ' saved')
      }
      toast.success('Կոդը գործարկվեց')
    } catch (err: any) {
      setTerminalOutput((prev) => prev + '\n> Error: ' + err.message)
      toast.error('Կոդի սխալ')
    }
  }

  const handleSaveFile = () => {
    if (!currentFile) return
    handleFileChange(currentFile.name, currentFile.content)
    toast.success('Ֆայլը պահպանվեց')
  }

  const handleTerminalCommand = (cmd: string) => {
    setTerminalOutput((prev) => prev + '\n$ ' + cmd)
    if (cmd === 'clear') {
      setTerminalOutput('> ')
    } else if (cmd === 'ls') {
      setTerminalOutput((prev) => prev + '\n' + files.map((f) => f.name).join('\n'))
    } else if (cmd.startsWith('cat ')) {
      const fileName = cmd.slice(4)
      const file = files.find((f) => f.name === fileName)
      if (file) {
        setTerminalOutput((prev) => prev + '\n' + file.content)
      } else {
        setTerminalOutput((prev) => prev + '\ncat: ' + fileName + ': No such file')
      }
    } else if (cmd === 'help') {
      setTerminalOutput((prev) => prev + '\nAvailable commands: ls, cat <file>, clear, help')
    } else if (cmd.trim()) {
      setTerminalOutput((prev) => prev + '\ncommand not found: ' + cmd)
    }
    setTerminalInput('')
  }

  return (
    <div className="flex h-full flex-col border rounded-lg overflow-hidden bg-slate-900 text-slate-100">
      <div className="flex items-center gap-2 border-b border-slate-700 p-2">
        <FolderOpen className="h-4 w-4 text-slate-400" />
        <span className="text-sm font-medium">AWESchool IDE</span>
        <div className="ml-auto flex gap-1">
          <Button size="icon" variant="ghost" onClick={handleCreateFile} className="h-7 w-7">
            <Plus className="h-3 w-3" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleSaveFile} className="h-7 w-7">
            <Save className="h-3 w-3" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleRunCode} className="h-7 w-7">
            <Play className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="w-48 border-r border-slate-700 flex flex-col">
          <div className="p-2 text-xs text-slate-400 border-b border-slate-700">Ֆայլեր</div>
          <ScrollArea className="flex-1">
            {files.map((file) => (
              <div
                key={file.name}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer hover:bg-slate-800 ${
                  activeFile === file.name ? 'bg-slate-800 text-violet-400' : 'text-slate-300'
                }`}
                onClick={() => setActiveFile(file.name)}
              >
                <FileCode className="h-3 w-3" />
                <span className="flex-1 truncate">{file.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDeleteFile(file.name)
                  }}
                  className="text-slate-500 hover:text-red-400"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <Tabs defaultValue="editor" className="flex-1 flex flex-col">
            <TabsList className="bg-slate-800 border-b border-slate-700 rounded-none">
              <TabsTrigger value="editor" className="text-xs">Խմբագրիչ</TabsTrigger>
              <TabsTrigger value="terminal" className="text-xs">Տերմինալ</TabsTrigger>
            </TabsList>
            <TabsContent value="editor" className="flex-1 m-0 p-0">
              {currentFile && (
                <Textarea
                  value={currentFile.content}
                  onChange={(e) => handleFileChange(currentFile.name, e.target.value)}
                  className="flex-1 h-full resize-none border-0 bg-slate-900 text-slate-100 font-mono text-sm p-4 rounded-none"
                  placeholder="Կոդը այստեղ..."
                  spellCheck={false}
                />
              )}
            </TabsContent>
            <TabsContent value="terminal" className="flex-1 m-0 p-0">
              <ScrollArea className="h-full p-3 font-mono text-xs">
                <pre className="text-green-400 whitespace-pre-wrap">{terminalOutput}</pre>
              </ScrollArea>
              <div className="flex items-center gap-2 border-t border-slate-700 p-2">
                <span className="text-green-400">$</span>
                <input
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleTerminalCommand(terminalInput)
                    }
                  }}
                  className="flex-1 bg-transparent border-0 outline-none text-slate-100 font-mono text-xs"
                  placeholder="Մուտքագրիր հրահանգ..."
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
