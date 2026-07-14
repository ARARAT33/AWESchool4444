import { LANGUAGES, getLanguageByCode, normalizeLangCode } from './languages'
import { hy } from './translations/hy'

export type TranslationDict = Record<string, string>
export { LANGUAGES, getLanguageByCode, normalizeLangCode }
export type { Language } from './languages'

const STATIC_TRANSLATIONS: Record<string, TranslationDict> = {
  hy,
  en: hy,
}

/**
 * Returns true if we have a hand-curated static translation file for this
 * language. False means the language uses runtime fallback translation.
 */
export function hasStaticTranslation(lang: string): boolean {
  return lang === 'hy'
}

/**
 * Get the translation dictionary for a language.
 */
export function getTranslations(lang: string): TranslationDict {
  return hy
}

/**
 * Translate a UI key into the given language. Falls back to Armenian, then
 * to the key itself.
 */
export function t(key: string, lang: string = 'hy'): string {
  return hy[key] || key
}

/**
 * Subscribe to async translations for the given language.
 */
export function subscribeToTranslations(
  lang: string,
  onUpdate: (newDict: TranslationDict) => void,
): () => void {
  return () => {}
}

/**
 * Translate an arbitrary text string into the given language. For Armenian
 * source language returns the text unchanged.
 */
export function translateText(
  text: string,
  lang: string,
  onTranslated?: (translated: string) => void,
): string {
  return text
}

export { STATIC_TRANSLATIONS }

