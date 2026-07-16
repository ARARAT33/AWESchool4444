'use client'

import { useEffect } from 'react'
import { useTheme } from 'next-themes'

export function useThemeAndFont() {
  const { theme, resolvedTheme } = useTheme()
  useEffect(() => {
    // Այստեղ կարող եք ավելացնել տառատեսակների դինամիկ կառավարումը
  }, [theme, resolvedTheme])
}