// src/lib/ai/providers.ts
import type { ApiConfig } from '@/lib/types'

export const PROVIDER_PRESETS: Record<string, {
  label: string
  defaultName: string
  defaultBaseUrl: string
  defaultModels: string[]
  docsHint: string
}> = {
  openai: {
    label: 'OpenAI',
    defaultName: 'OpenAI API',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModels: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    docsHint: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
  anthropic: {
    label: 'Anthropic',
    defaultName: 'Anthropic API',
    defaultBaseUrl: 'https://api.anthropic.com/v1',
    defaultModels: ['claude-3-opus-20240229', 'claude-3-sonnet-20240229', 'claude-3-haiku-20240229'],
    docsHint: 'sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
  google: {
    label: 'Google Gemini',
    defaultName: 'Google Gemini API',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModels: ['gemini-pro', 'gemini-1.5-pro-latest'],
    docsHint: 'AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
  z_ai: {
    label: 'Z.AI',
    defaultName: 'Z.AI API',
    defaultBaseUrl: 'https://api.z.ai/v1',
    defaultModels: ['z-gpt-4o', 'z-claude-3-opus'],
    docsHint: 'z-ai-sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
  custom: {
    label: 'Custom (OpenAI Compatible)',
    defaultName: 'Custom API',
    defaultBaseUrl: 'https://api.example.com/v1',
    defaultModels: ['custom-model'],
    docsHint: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
}

export const PROVIDER_ORDER = Object.keys(PROVIDER_PRESETS)