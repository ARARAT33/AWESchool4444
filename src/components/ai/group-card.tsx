// src/components/ai/group-card.tsx
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Trash2, Layers, Plus } from 'lucide-react'
import type { ApiConfig, ApiGroup } from '@/lib/types'
import { cn } from '@/lib/utils'

interface GroupCardProps {
  group: ApiGroup
  apis: ApiConfig[]
  onUpdate: (patch: Partial<ApiGroup>) => void
  onRemove: () => void
}

export function GroupCard({ group, apis, onUpdate, onRemove }: GroupCardProps) {
  const availableApis = apis.filter(api => !group.memberApiIds.includes(api.id))

  const addMember = (apiId: string) => {
    onUpdate({ memberApiIds: [...group.memberApiIds, apiId] })
  }

  const removeMember = (apiId: string) => {
    onUpdate({ memberApiIds: group.memberApiIds.filter(id => id !== apiId) })
  }

  return (
    <Card className="relative">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-blue-600" />
          <Input
            value={group.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="text-lg font-bold border-none p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </CardTitle>
        <CardDescription>
          Խմբերն ապահովում են ավտոմատ պահեստային անցում մի քանի API-ների միջև։
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label>Մասնակից API-ներ (հերթականությամբ)</Label>
          {group.memberApiIds.length === 0 ? (
            <p className="text-sm text-muted-foreground">Ավելացրու API-ներ այս խմբին։</p>
          ) : (
            <div className="flex flex-col gap-2">
              {group.memberApiIds.map((apiId, index) => {
                const api = apis.find(a => a.id === apiId)
                return api ? (
                  <div key={apiId} className="flex items-center justify-between rounded-md border p-3">
                    <span className="text-sm font-medium">
                      {index + 1}. {api.name} ({api.kind})
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => removeMember(apiId)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ) : (
                  <div key={apiId} className="flex items-center justify-between rounded-md border border-red-300 bg-red-50 p-3 text-red-800">
                    <span className="text-sm font-medium">
                      {index + 1}. Անհայտ API (ID: {apiId})
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => removeMember(apiId)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
        {availableApis.length > 0 && (
          <div className="flex items-center gap-2">
            <Select onValueChange={addMember} value="">
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Ավելացնել API" />
              </SelectTrigger>
              <SelectContent>
                {availableApis.map((api) => (
                  <SelectItem key={api.id} value={api.id}>{api.name} ({api.kind})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </CardContent>
      <Button variant="destructive" size="icon" className="absolute right-4 top-4" onClick={onRemove}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </Card>
  )
}