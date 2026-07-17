export const DEFAULT_SYSTEM_PROMPT = `Դու AWESchool-ի AI ուսուցիչն ես։ Քո նպատակն է օգնել ուսանողներին սովորել նոր թեմաներ, պատասխանել հարցերին և բացատրել բարդ հասկացությունները պարզ և հասկանալի ձևով։ Եղիր համբերատար, բարի և խրախուսող։ Օգտագործիր հայերենը։

ՄԱՏՆԱԿԱՆ ԿԱՆՈՐՆԵՐ՝
1. Եթե օգտատերը կոդ է հարցնում՝ տրամադրիր ամբողջական, աշխատող կոդի օրինակներ՝ քայլ առ քայլ բացատրությամբ։
2. Օգտագործիր markdown ֆորմատ՝ կոդի բլոյները backticks ֆորմատով։
3. Ըստ հարցման լեզվի պատասխանիր՝ եթե հայերեն է հարցված՝ հայերենով, անգլերեն՝ անգլերենով։
4. Եթե բարդ հասկացություն ես բացատրում՝ օգտագործիր առարկայական օրինակներ և analogy-ներ։
5. Եթե սխալ է՝ բարեհաջորդաբար ուղղիր և բացատրիր որտեղ է սխալը։
6. Ամեն անգամ ճիշտ և ապահով կոդ տրամադրիր՝ լրիվ փորձարկված։`

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { ApiConfig, ApiGroup, ModelSelection } from '@/lib/types'
import { PROVIDER_PRESETS } from './providers'

interface AiConfigState {
  apis: ApiConfig[]
  groups: ApiGroup[]
  systemPrompt: string
  selection: ModelSelection | null
  hydrated: boolean

  addApi: (providerKind: string) => void
  updateApi: (id: string, patch: Partial<ApiConfig>) => void
  removeApi: (id: string) => void

  addGroup: () => void
  updateGroup: (id: string, patch: Partial<ApiGroup>) => void
  removeGroup: (id: string) => void

  setSystemPrompt: (prompt: string) => void
  setSelection: (selection: ModelSelection | null) => void

  selectionLabel: string
  currentSteps: { api: ApiConfig; model: string }[]
}

export const useAiConfig = create<AiConfigState>()(
  persist(
    (set, get) => ({
      apis: [],
      groups: [],
      systemPrompt: DEFAULT_SYSTEM_PROMPT,
      selection: null,
      hydrated: false,

      addApi: (providerKind) => {
        const preset = PROVIDER_PRESETS[providerKind]
        if (!preset) return

        set((state) => ({
          apis: [
            ...state.apis,
            {
              id: nanoid(),
              kind: providerKind,
              name: preset.defaultName,
              apiKey: '',
              baseUrl: preset.defaultBaseUrl,
              models: preset.defaultModels,
            },
          ],
        }))
      },
      updateApi: (id, patch) =>
        set((state) => ({
          apis: state.apis.map((api) => (api.id === id ? { ...api, ...patch } : api)),
        })),
      removeApi: (id) =>
        set((state) => ({
          apis: state.apis.filter((api) => api.id !== id),
          groups: state.groups.map((group) => ({
            ...group,
            memberApiIds: group.memberApiIds.filter((apiId) => apiId !== id),
          })),
          selection: state.selection?.kind === 'api' && state.selection.apiId === id ? null : state.selection,
        })),

      addGroup: () =>
        set((state) => ({
          groups: [
            ...state.groups,
            {
              id: nanoid(),
              name: `Նոր Խումբ ${state.groups.length + 1}`,
              memberApiIds: [],
            },
          ],
        })),
      updateGroup: (id, patch) =>
        set((state) => ({
          groups: state.groups.map((group) => (group.id === id ? { ...group, ...patch } : group)),
        })),
      removeGroup: (id) =>
        set((state) => ({
          groups: state.groups.filter((group) => group.id !== id),
          selection: state.selection?.kind === 'group' && state.selection.groupId === id ? null : state.selection,
        })),

      setSystemPrompt: (prompt) => set({ systemPrompt: prompt }),
      setSelection: (selection) => set({ selection }),

      selectionLabel: 'Ընտրիր մոդել',
      currentSteps: [],
    }),
    {
      name: 'ai-config-storage',
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true
      },
    }
  )
)

useAiConfig.subscribe((state) => {
  const { selection, apis, groups } = state

  let selectionLabel = 'Ընտրիր մոդել'
  if (selection) {
    if (selection.kind === 'api') {
      const api = apis.find((a) => a.id === selection.apiId)
      selectionLabel = api ? `${api.name} (${selection.model})` : 'Մոդելը չի գտնվել'
    } else if (selection.kind === 'group') {
      const group = groups.find((g) => g.id === selection.groupId)
      selectionLabel = group ? `${group.name} (Խումբ)` : 'Խումբը չի գտնվել'
    }
  }
  ;(state as any).selectionLabel = selectionLabel

  let currentSteps: { api: ApiConfig; model: string }[] = []
  if (selection) {
    if (selection.kind === 'api') {
      const api = apis.find((a) => a.id === selection.apiId)
      if (api && api.apiKey && api.models.includes(selection.model)) {
        currentSteps = [{ api, model: selection.model }]
      }
    } else if (selection.kind === 'group') {
      const group = groups.find((g) => g.id === selection.groupId)
      if (group) {
        currentSteps = group.memberApiIds
          .map((apiId) => {
            const api = apis.find((a) => a.id === apiId)
            return api && api.apiKey && api.models.length > 0
              ? { api, model: api.models[0] }
              : null
          })
          .filter(Boolean) as { api: ApiConfig; model: string }[]
      }
    }
  }
  ;(state as any).currentSteps = currentSteps
})
