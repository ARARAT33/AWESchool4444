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
  voices: VoiceInfo[]
  armenianVoices: VoiceInfo[]
  selectedVoice: VoiceInfo | null
  rate: number
  pitch: number
  volume: number
  engine: 'web-speech' | 'google-translate'
}

export interface TTSOptions {
  rate?: number
  pitch?: number
  volume?: number
  voice?: VoiceInfo | null
  lang?: string
}

// Տեքստը բաժանել մասերի Google Translate-ի համար (առավելագույնը ~200 նիշ)
function chunkText(text: string, maxLen = 180): string[] {
  const chunks: string[] = []
  let current = ''

  // Բաժանել ըստ նախադասությունների
  const sentences = text.split(/(?<=[.!?։])\s+/)

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).length > maxLen) {
      if (current) chunks.push(current.trim())
      // Եթե նախադասությունը շատ երկար է՝ բաժանել ըստ ստորակետերի
      if (sentence.length > maxLen) {
        const parts = sentence.split(/(?<=[,;])\s+/)
        current = ''
        for (const part of parts) {
          if ((current + ' ' + part).length > maxLen) {
            if (current) chunks.push(current.trim())
            // Եթե դեռ երկար է՝ բաժանել ըստ բառերի
            if (part.length > maxLen) {
              let wordChunk = ''
              for (const word of part.split(/\s+/)) {
                if ((wordChunk + ' ' + word).length > maxLen) {
                  if (wordChunk) chunks.push(wordChunk.trim())
                  wordChunk = word
                } else {
                  wordChunk += ' ' + word
                }
              }
              if (wordChunk) chunks.push(wordChunk.trim())
              current = ''
            } else {
              current = part
            }
          } else {
            current += ' ' + part
          }
        }
      } else {
        current = sentence
      }
    } else {
      current += ' ' + sentence
    }
  }

  if (current.trim()) chunks.push(current.trim())
  return chunks.filter(c => c.length > 0)
}

// Google Translate TTS URL ստեղծել
function getGoogleTTSUrl(text: string, lang = 'hy'): string {
  const encoded = encodeURIComponent(text)
  return `https://translate.google.com/translate_tts?ie=UTF-8&q=${encoded}&tl=${lang}&client=tw-ob`
}

export function useTTS() {
  const persistedSettings = useProgressStore((state) => state.ttsSettings)
  const setTTSSettings = useProgressStore((state) => state.setTTSSettings)

  const initialSupported = typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window

  const [state, setState] = useState<TTSState>({
    isSupported: initialSupported,
    isSpeaking: false,
    isPaused: false,
    voices: [],
    armenianVoices: [],
    selectedVoice: null,
    rate: persistedSettings.rate,
    pitch: persistedSettings.pitch,
    volume: persistedSettings.volume,
    engine: 'web-speech',
  })

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const googleChunksRef = useRef<string[]>([])
  const googleChunkIndexRef = useRef(0)

  // Բեռնել ձայները
  useEffect(() => {
    if (typeof window === 'undefined') return

    const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
    if (!supported) return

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

      const armenianVoices = voiceInfos.filter(v => v.isArmenian)
      let selectedVoice = armenianVoices[0] || null

      if (!selectedVoice) {
        const googleVoice = voiceInfos.find(v =>
          v.name.toLowerCase().includes('google') &&
          (v.lang.startsWith('ru') || v.lang.startsWith('en'))
        )
        selectedVoice = googleVoice || voiceInfos.find(v => v.lang.startsWith('ru')) || voiceInfos[0] || null
      }

      setState(prev => ({
        ...prev,
        isSupported: true,
        voices: voiceInfos,
        armenianVoices,
        selectedVoice: prev.selectedVoice || selectedVoice,
      }))

      if (persistedSettings.voiceURI) {
        const savedVoice = voiceInfos.find(v => v.voiceURI === persistedSettings.voiceURI)
        if (savedVoice) {
          setState(prev => ({ ...prev, selectedVoice: savedVoice }))
        }
      }
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    const timers = [100, 500, 1000].map(ms => setTimeout(loadVoices, ms))

    return () => {
      window.speechSynthesis.onvoiceschanged = null
      window.speechSynthesis.cancel()
      timers.forEach(t => clearTimeout(t))
    }
  }, [persistedSettings.voiceURI])

  // Web Speech API-ով խոսել (սա նախ՝ որպեսզի speakWithGoogle-ը կարողանա ֆոլբեք անել)
  const speakWithWebSpeech = useCallback((text: string, lang: string) => {
    if (!window.speechSynthesis) return

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = state.rate
    utterance.pitch = state.pitch
    utterance.volume = state.volume
    utterance.lang = lang || 'hy-AM'

    const voiceToUse = state.selectedVoice
    if (voiceToUse) {
      const actualVoice = window.speechSynthesis.getVoices().find(
        v => v.voiceURI === voiceToUse.voiceURI
      )
      if (actualVoice) utterance.voice = actualVoice
    }

    utterance.onstart = () => {
      setState(prev => ({ ...prev, isSpeaking: true, isPaused: false, engine: 'web-speech' }))
    }
    utterance.onend = () => {
      setState(prev => ({ ...prev, isSpeaking: false, isPaused: false }))
    }
    utterance.onerror = () => {
      setState(prev => ({ ...prev, isSpeaking: false, isPaused: false }))
    }
    utterance.onpause = () => setState(prev => ({ ...prev, isPaused: true }))
    utterance.onresume = () => setState(prev => ({ ...prev, isPaused: false }))

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }, [state.rate, state.pitch, state.volume, state.selectedVoice])

  // Google Translate-ով խոսել - ավելի հուսալի տարբերակ
  const speakWithGoogle = useCallback((text: string, lang: string) => {
    if (!text) return

    const chunks = chunkText(text)
    googleChunksRef.current = chunks
    googleChunkIndexRef.current = 0

    // Ստեղծել audio էլեմենտ
    if (!audioRef.current) {
      audioRef.current = new Audio()
      // Removed crossOrigin = 'anonymous' to avoid CORS block from Google Translate
    }
    const audio = audioRef.current

    const playNextChunk = () => {
      if (googleChunkIndexRef.current >= googleChunksRef.current.length) {
        setState(prev => ({ ...prev, isSpeaking: false, isPaused: false, engine: 'web-speech' }))
        return
      }

      const chunk = googleChunksRef.current[googleChunkIndexRef.current]
      const url = getGoogleTTSUrl(chunk, lang)

      audio.src = url
      audio.volume = state.volume

      // Փորձել նվագարկել
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Հաջող սկսվեց
        }).catch((err) => {
          console.warn('Google TTS play error:', err)
          // Եթե Google Translate-ը չի աշխատում, փորձել Web Speech API
          setState(prev => ({ ...prev, engine: 'web-speech' }))
          speakWithWebSpeech(text, lang)
        })
      }

      audio.onended = () => {
        googleChunkIndexRef.current++
        if (googleChunkIndexRef.current < googleChunksRef.current.length) {
          // Փոքր դադար chunk-երի միջև
          setTimeout(playNextChunk, 100)
        } else {
          setState(prev => ({ ...prev, isSpeaking: false, isPaused: false, engine: 'web-speech' }))
        }
      }

      audio.onerror = (e) => {
        console.warn('Google TTS audio error, falling back to Web Speech API')
        // Անմիջապես անցնել Web Speech API-ին
        setState(prev => ({ ...prev, engine: 'web-speech' }))
        speakWithWebSpeech(text, lang)
      }
    }

    setState(prev => ({ ...prev, isSpeaking: true, isPaused: false, engine: 'google-translate' }))
    playNextChunk()
  }, [speakWithWebSpeech, state.volume])

  // Հիմնական speak ֆունկցիա - ավտոմատ լեզվի որոշում
  const speak = useCallback((text: string, options?: TTSOptions) => {
    if (!text) return

    // Ստանալ լեզուն store-ից, եթե չկա options-ում
    const siteLang = useProgressStore.getState().language || 'hy'
    const lang = options?.lang || siteLang
    const langShort = lang.split('-')[0] // 'hy', 'en', 'ru', etc.

    // Կանգնեցնել նախորդը
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }

    // Google Translate TTS-ը աշխատում է բոլոր լեզուների համար
    // Ավտոմատ օգտագործել Google TTS ըստ կայքի լեզվի
    speakWithGoogle(text, langShort)
  }, [speakWithWebSpeech, speakWithGoogle])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    googleChunksRef.current = []
    googleChunkIndexRef.current = 0
    setState(prev => ({ ...prev, isSpeaking: false, isPaused: false, engine: 'web-speech' }))
  }, [])

  const pause = useCallback(() => {
    if (state.engine === 'google-translate' && audioRef.current) {
      audioRef.current.pause()
      setState(prev => ({ ...prev, isPaused: true }))
    } else if (window.speechSynthesis) {
      window.speechSynthesis.pause()
      setState(prev => ({ ...prev, isPaused: true }))
    }
  }, [state.engine])

  const resume = useCallback(() => {
    if (state.engine === 'google-translate' && audioRef.current) {
      audioRef.current.play()
      setState(prev => ({ ...prev, isPaused: false }))
    } else if (window.speechSynthesis) {
      window.speechSynthesis.resume()
      setState(prev => ({ ...prev, isPaused: false }))
    }
  }, [state.engine])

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

  const hasArmenianVoice = state.armenianVoices.length > 0

  return {
    ...state,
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
