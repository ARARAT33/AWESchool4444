'use client'

import { useEffect, useMemo, useState } from 'react'
import { nanoid } from 'nanoid'
import { ApiConfig, ApiGroup, ModelSelection, ProviderKind } from '@/lib/types'
import { PROVIDER_PRESETS } from './providers'

export const DEFAULT_SYSTEM_PROMPT = 'Դու համբերատար և բարի AI ուսուցիչ ես։ Բացատրի՛ր պարզ, քայլ առ քայլ և հայերենով։'
const empty = (): ApiConfig[] => []
function savedConfig() {
  if (typeof window === 'undefined') return {}
  try { return JSON.parse(localStorage.getItem('aweschool-ai') || '{}') as Partial<{ apis: ApiConfig[]; groups: ApiGroup[]; systemPrompt: string; selection: ModelSelection | null }> } catch { return {} }
}
export function useAiConfig() {
  const saved = savedConfig()
  const [apis, setApis] = useState<ApiConfig[]>(() => saved.apis || empty())
  const [groups, setGroups] = useState<ApiGroup[]>(() => saved.groups || [])
  const [systemPrompt, setSystemPromptState] = useState(() => saved.systemPrompt || DEFAULT_SYSTEM_PROMPT)
  const [selection, setSelection] = useState<ModelSelection | null>(() => saved.selection || null)
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => { const timer = window.setTimeout(() => setHydrated(true), 0); return () => window.clearTimeout(timer) }, [])
  useEffect(() => { if (hydrated) localStorage.setItem('aweschool-ai', JSON.stringify({ apis, groups, systemPrompt, selection })) }, [apis, groups, systemPrompt, selection, hydrated])
  const update = (nextApis: ApiConfig[], nextGroups = groups) => { setApis(nextApis); setGroups(nextGroups) }
  const addApi = (provider: ProviderKind) => { const preset = PROVIDER_PRESETS[provider]; const api = { id: nanoid(), name: preset.label, provider, apiKey: '', baseUrl: preset.baseUrl, models: [] }; setApis((items) => [...items, api]) }
  const updateApi = (id: string, patch: Partial<ApiConfig>) => setApis((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item))
  const removeApi = (id: string) => { setApis((items) => items.filter((item) => item.id !== id)); setGroups((items) => items.map((group) => ({ ...group, memberApiIds: group.memberApiIds.filter((item) => item !== id) }))) }
  const addGroup = () => setGroups((items) => [...items, { id: nanoid(), name: `Նոր խումբ ${items.length + 1}`, memberApiIds: [] }])
  const updateGroup = (id: string, patch: Partial<ApiGroup>) => setGroups((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item))
  const removeGroup = (id: string) => setGroups((items) => items.filter((item) => item.id !== id))
  const currentSteps = useMemo(() => {
    if (!selection) return []
    if (selection.kind === 'api') { const api = apis.find((item) => item.id === selection.apiId); return api?.models.includes(selection.model) ? [{ api, model: selection.model }] : [] }
    const group = groups.find((item) => item.id === selection.groupId)
    return group?.memberApiIds.flatMap((id) => { const api = apis.find((item) => item.id === id); return api?.models[0] ? [{ api, model: api.models[0] }] : [] }) || []
  }, [selection, apis, groups])
  const selectionLabel = selection?.kind === 'group' ? groups.find((item) => item.id === selection.groupId)?.name || 'Ընտրել մոդել' : selection ? `${apis.find((item) => item.id === selection.apiId)?.name || ''} · ${selection.model}` : 'Ընտրել մոդել'
  return { apis, groups, systemPrompt, hydrated, selection, currentSteps, selectionLabel, setSelection, setSystemPrompt: setSystemPromptState, addApi, updateApi, removeApi, addGroup, updateGroup, removeGroup }
}
