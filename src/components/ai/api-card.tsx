// src/components/ai/api-card.tsx
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Trash2, Eye, EyeOff } from 'lucide-react'
import type { ApiConfig } from '@/lib/types'
import { PROVIDER_PRESETS } from '@/lib/ai/providers'

interface ApiCardProps {
  api: ApiConfig
  onUpdate: (patch: Partial<ApiConfig>) => void
  onRemove: () => void
}

export function ApiCard({ api, onUpdate, onRemove }: ApiCardProps) {
  const [showKey, setShowKey] = useState(false)
  const preset = PROVIDER_PRESETS[api.kind]

  return (
    <Card className="relative">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {preset.label} API
          <span className="text-sm font-normal text-muted-foreground">({api.kind})</span>
        </CardTitle>
        <CardDescription>Կարգավորիր քո {preset.label} API-ի մուտքի տվյալները։</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor={`api-name-${api.id}`}>Անուն</Label>
          <Input
            id={`api-name-${api.id}`}
            value={api.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder={preset.defaultName}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`api-key-${api.id}`}>API բանալի</Label>
          <div className="relative">
            <Input
              id={`api-key-${api.id}`}
              type={showKey ? 'text' : 'password'}
              value={api.apiKey}
              onChange={(e) => onUpdate({ apiKey: e.target.value })}
              placeholder={preset.docsHint}
              className="pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`api-base-url-${api.id}`}>Base URL</Label>
          <Input
            id={`api-base-url-${api.id}`}
            value={api.baseUrl}
            onChange={(e) => onUpdate({ baseUrl: e.target.value })}
            placeholder={preset.defaultBaseUrl}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`api-models-${api.id}`}>Մոդելներ (բաժանված ստորակետով)</Label>
          <Input
            id={`api-models-${api.id}`}
            value={api.models.join(', ')}
            onChange={(e) => onUpdate({ models: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
            placeholder={preset.defaultModels.join(', ')}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`api-default-model-${api.id}`}>Կանխադրված մոդել</Label>
          <Select
            value={api.models[0] || ''}
            onValueChange={(value) => onUpdate({ models: [value, ...api.models.filter(m => m !== value)] })}
          >
            <SelectTrigger id={`api-default-model-${api.id}`}>
              <SelectValue placeholder="Ընտրել կանխադրված մոդել" />
            </SelectTrigger>
            <SelectContent>
              {api.models.map((model) => (
                <SelectItem key={model} value={model}>{model}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <Button variant="destructive" size="icon" className="absolute right-4 top-4" onClick={onRemove}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </Card>
  )
}