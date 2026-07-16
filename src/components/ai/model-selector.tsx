// src/components/ai/model-selector.tsx
'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { ChevronDown, Bot, Layers } from 'lucide-react'
import type { ApiConfig, ApiGroup, ModelSelection } from '@/lib/types'

interface ModelSelectorProps {
  apis: ApiConfig[]
  groups: ApiGroup[]
  selection: ModelSelection | null
  label: string
  onSelect: (selection: ModelSelection | null) => void
}

export function ModelSelector({ apis, groups, selection, label, onSelect }: ModelSelectorProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Bot className="h-4 w-4" />
          {label}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Ընտրել AI մոդել</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <DropdownMenuGroup>
          {apis.length === 0 && groups.length === 0 && (
            <DropdownMenuItem disabled>
              Ավելացրեք API-ներ կամ խմբեր
            </DropdownMenuItem>
          )}

          {apis.map((api) => (
            <DropdownMenuSub key={api.id}>
              <DropdownMenuSubTrigger>
                <Bot className="mr-2 h-4 w-4" />
                <span>{api.name}</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {api.models.map((model) => (
                  <DropdownMenuItem
                    key={model}
                    onClick={() => onSelect({ kind: 'api', apiId: api.id, model })}
                    className={selection?.kind === 'api' && selection.apiId === api.id && selection.model === model ? 'font-bold' : ''}
                  >
                    {model}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          ))}

          {groups.map((group) => (
            <DropdownMenuItem
              key={group.id}
              onClick={() => onSelect({ kind: 'group', groupId: group.id })}
              className={selection?.kind === 'group' && selection.groupId === group.id ? 'font-bold' : ''}
            >
              <Layers className="mr-2 h-4 w-4" />
              <span>{group.name} (Խումբ)</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Helper components for nested dropdowns (assuming shadcn/ui provides these or similar)
const DropdownMenuSub = ({ children }: { children: React.ReactNode }) => <div className="relative">{children}</div>
const DropdownMenuSubTrigger = ({ children }: { children: React.ReactNode }) => <div className="flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent">{children}</div>
const DropdownMenuSubContent = ({ children }: { children: React.ReactNode }) => (
  <DropdownMenuContent side="right" alignOffset={-5} className="w-48">
    {children}
  </DropdownMenuContent>
)