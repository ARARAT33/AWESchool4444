import { ProviderKind } from '@/lib/types'

export const PROVIDER_PRESETS: Record<ProviderKind, { label: string; baseUrl: string; docsHint: string; suggestedModels: string[] }> = {
  openai: { label: 'OpenAI', baseUrl: 'https://api.openai.com/v1', docsHint: 'sk-…', suggestedModels: ['gpt-4o-mini', 'gpt-4o'] },
  anthropic: { label: 'Anthropic', baseUrl: 'https://api.anthropic.com/v1', docsHint: 'sk-ant-…', suggestedModels: ['claude-3-5-sonnet-latest'] },
  google: { label: 'Google', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', docsHint: 'AIza…', suggestedModels: ['gemini-2.0-flash'] },
  compatible: { label: 'OpenAI-compatible', baseUrl: 'https://api.example.com/v1', docsHint: 'API բանալի', suggestedModels: ['model-name'] },
}
export const PROVIDER_ORDER: ProviderKind[] = ['openai', 'anthropic', 'google', 'compatible']
