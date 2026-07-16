'use client'

import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'system'
export type FontSize = 'small' | 'medium' | 'large'

export function useThemeAndFont() {
  const [theme, setTheme] = useState<Theme>(() => typeof window === 'undefined' ? 'system' : (localStorage.getItem('aweschool-theme') as Theme | null) || 'system')
  const [fontSize, setFontSize] = useState<FontSize>(() => typeof window === 'undefined' ? 'medium' : (localStorage.getItem('aweschool-font') as FontSize | null) || 'medium')

  useEffect(() => {
    applyTheme(theme)
    document.documentElement.dataset.fontSize = fontSize
  }, [theme, fontSize])

  const changeTheme = (next: Theme) => {
    setTheme(next)
    localStorage.setItem('aweschool-theme', next)
    applyTheme(next)
  }
  const changeFontSize = (next: FontSize) => {
    setFontSize(next)
    localStorage.setItem('aweschool-font', next)
    document.documentElement.dataset.fontSize = next
  }
  return { theme, fontSize, setTheme: changeTheme, setFontSize: changeFontSize }
}

function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}
