'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useProgressStore } from '@/lib/store/progress'

export interface VoiceInfo {
  name: string
  lang: string
  voiceURI: string
  isArmenian: boolean
  isDefault: boolean
}

export interface TTSState {
  isSupported: boolean
  isSpeaking: boolean
  isPaused: boolean
  isLoading: boolean
voices: VoiceInfo[]
armenianVoices: VoiceInfo[]
selectedVoice: VoiceInfo | null
  rate: number
  pitch: number
  volume: number
  engine: 'web-speech' | 'espeak' | 'google-translate' | null
}

export interface TTSOptions {
  lang?: string
}

function chunkText(text: string): string[] {
  const chunks: string[] = []
  const sentences = text.match(/[^.!?]+[.!?]+|\s*[^.!?]+\s*/g) || [text]
  let currentChunk = ''

  for (const sentence of sentences) {
    if (currentChunk.length + sentence.length > 150) {
      if (currentChunk) chunks.push(currentChunk.trim())
      currentChunk = sentence
    } else {
      currentChunk += sentence
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim())
  return chunks
}

function getGoogleTTSUrl(text: string, lang = 'hy'): string {
  const encoded = encodeURIComponent(text)
  return `https://translate.google.com/translate_tts?ie=UTF-8&q=${encoded}&tl=${lang}&client=tw-ob`
}

// Queue item type
interface QueueItem {
  text: string
  lang: string
  retries: number
}

export function useTTS() {
  const persistedSettings = useProgressStore((state) => state.ttsSettings)
  const setTTSSettings = useProgressStore((state) => state.setTTSSettings)
  const siteLanguage = useProgressStore((state) => state.language) || 'hy'

  const initialSupported = typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window

  const [state, setState] = useState<TTSState>({
    isSupported: initialSupported,
    isSpeaking: false,
    isPaused: false,
    isLoading: false,
 voices: [],
armenianVoices: [],
selectedVoice: null,
    rate: persistedSettings.rate ?? 1,
    pitch: persistedSettings.pitch ?? 1,
    volume: persistedSettings.volume ?? 1,
    engine: null
  })

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  
  // Queue Manager refs
  const queueRef = useRef<QueueItem[]>([])
  const isProcessingQueue = useRef(false)
  const currentEngineRef = useRef<'web-speech' | 'espeak' | 'google-translate' | null>(null)

  // Voice Caching & Loading
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length === 0) return

      const voiceInfos: VoiceInfo[] = voices.map(v => ({
        name: v.name,
        lang: v.lang,
        voiceURI: v.voiceURI,
        isArmenian: v.lang.toLowerCase().startsWith('hy'),
        isDefault: v.default,
      }))

      setState(prev => {
        let bestVoice = voiceInfos.find(v => v.voiceURI === persistedSettings.voiceURI)
        if (!bestVoice) {
           bestVoice = voiceInfos.find(v => v.lang.startsWith(siteLanguage.split('-')[0])) || voiceInfos[0]
        }
        return {
          ...prev,
       voices: voiceInfos,
armenianVoices: voiceInfos.filter(v => v.isArmenian),
selectedVoice: bestVoice || null,
        }
      })
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [persistedSettings.voiceURI, siteLanguage])

  // Core playback engines
  const playWebSpeech = (text: string, lang: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = state.rate
      utterance.pitch = state.pitch
      utterance.volume = state.volume
      utterance.lang = lang

      if (state.selectedVoice) {
        const actualVoice = window.speechSynthesis.getVoices().find(v => v.voiceURI === state.selectedVoice?.voiceURI)
        if (actualVoice) utterance.voice = actualVoice
      }

      utterance.onstart = () => {
        setState(prev => ({ ...prev, isSpeaking: true, isLoading: false, engine: 'web-speech' }))
        currentEngineRef.current = 'web-speech'
      }
      utterance.onend = () => {
        resolve()
      }
      utterance.onerror = (e) => {
        reject(e)
      }

      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
    })
  }

  const playAudioUrl = (url: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (!audioRef.current) audioRef.current = new Audio()
      const audio = audioRef.current
      audio.src = url
      audio.volume = state.volume
      
      let timeoutId = setTimeout(() => {
        audio.pause()
        reject(new Error('Audio timeout'))
      }, 15000)

      audio.onplay = () => {
        clearTimeout(timeoutId)
        setState(prev => ({ ...prev, isSpeaking: true, isLoading: false }))
      }
      audio.onended = () => resolve()
      audio.onerror = () => {
        clearTimeout(timeoutId)
        reject(new Error('Audio playback error'))
      }

      audio.play().catch(err => {
        clearTimeout(timeoutId)
        reject(err)
      })
    })
  }

  const playEspeak = async (text: string, lang: string): Promise<void> => {
    // Attempt self-hosted eSpeak NG fallback via relative API
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang })
    })
    if (!res.ok) throw new Error('eSpeak not available')
    const data = await res.json()
    if (data.audioUrl) {
      currentEngineRef.current = 'espeak'
      setState(prev => ({ ...prev, engine: 'espeak' }))
      await playAudioUrl(data.audioUrl)
    } else {
      throw new Error('Invalid eSpeak response')
    }
  }

  const playGoogleTranslate = async (text: string, lang: string): Promise<void> => {
    currentEngineRef.current = 'google-translate'
    setState(prev => ({ ...prev, engine: 'google-translate' }))
    const url = getGoogleTTSUrl(text, lang)
    await playAudioUrl(url)
  }

  const processQueue = useCallback(async () => {
    if (isProcessingQueue.current || queueRef.current.length === 0) return
    isProcessingQueue.current = true

    while (queueRef.current.length > 0) {
      const item = queueRef.current[0]
      setState(prev => ({ ...prev, isLoading: true }))
      
      try {
        // Strategy: Web Speech API -> eSpeak NG -> Google Translate
        const langShort = item.lang.split('-')[0]
        const hasLocalVoice = window.speechSynthesis?.getVoices().some(v => v.lang.startsWith(langShort))
        
        if (hasLocalVoice) {
          try {
            await playWebSpeech(item.text, item.lang)
          } catch(e) {
            console.warn('Web Speech failed, trying eSpeak')
            throw e
          }
        } else {
          try {
            await playEspeak(item.text, langShort)
          } catch(e) {
            console.warn('eSpeak failed, trying Google Translate')
            await playGoogleTranslate(item.text, langShort)
          }
        }
        
        // Success, remove from queue
        queueRef.current.shift()
      } catch (error) {
        console.error('TTS Error for chunk:', error)
        if (item.retries < 2) {
           item.retries++
           // Wait a bit before retry
           await new Promise(r => setTimeout(r, 1000))
        } else {
           // Max retries reached, skip chunk
           queueRef.current.shift()
        }
      }
    }

    isProcessingQueue.current = false
    setState(prev => ({ ...prev, isSpeaking: false, isPaused: false, isLoading: false, engine: null }))
    currentEngineRef.current = null
  }, [state.rate, state.pitch, state.volume, state.selectedVoice])

  const speak = useCallback((text: string, options?: TTSOptions) => {
    if (!text) return
    
    // Stop current
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    
    const lang = options?.lang || siteLanguage
    const chunks = chunkText(text)
    
    queueRef.current = chunks.map(chunk => ({ text: chunk, lang, retries: 0 }))
    isProcessingQueue.current = false
    
    processQueue()
  }, [processQueue, siteLanguage])

  const stop = useCallback(() => {
    queueRef.current = []
    isProcessingQueue.current = false
    if (audioRef.current) {
      audioRef.current.pause()
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setState(prev => ({ ...prev, isSpeaking: false, isPaused: false, isLoading: false, engine: null }))
  }, [])

  const pause = useCallback(() => {
    if (currentEngineRef.current === 'web-speech') {
      window.speechSynthesis.pause()
    } else if (audioRef.current) {
      audioRef.current.pause()
    }
    setState(prev => ({ ...prev, isPaused: true }))
  }, [])

  const resume = useCallback(() => {
    if (currentEngineRef.current === 'web-speech') {
      window.speechSynthesis.resume()
    } else if (audioRef.current) {
      audioRef.current.play()
    }
    setState(prev => ({ ...prev, isPaused: false }))
  }, [])

  const setVoice = useCallback((voice: VoiceInfo) => {
    setState(prev => ({ ...prev, selectedVoice: voice }))
    setTTSSettings({ voiceURI: voice.voiceURI })
  }, [setTTSSettings])

  const setRate = useCallback((rate: number) => {
    setState(prev => ({ ...prev, rate }))
    setTTSSettings({ rate })
  }, [setTTSSettings])

  const setPitch = useCallback((pitch: number) => {
    setState(prev => ({ ...prev, pitch }))
    setTTSSettings({ pitch })
  }, [setTTSSettings])

  const setVolume = useCallback((volume: number) => {
    setState(prev => ({ ...prev, volume }))
    setTTSSettings({ volume })
  }, [setTTSSettings])

  const hasArmenianVoice = state.voices.some(v => v.isArmenian)
  const armenianVoices = state.armenianVoices

  return {
    ...state,
      armenianVoices,
    speak,
    stop,
    pause,
    resume,
    setVoice,
    setRate,
    setPitch,
    setVolume,
    hasArmenianVoice,
  }
}
