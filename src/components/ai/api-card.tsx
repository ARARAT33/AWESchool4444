"use client";

import { useState } from "react";
import { Eye, EyeOff, Trash2, ChevronDown } from "lucide-react";
import type { ApiConfig } from "@/lib/types";
import { PROVIDER_PRESETS } from "@/lib/ai/providers";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ModelsInput } from "./models-input";
import { cn } from "@/lib/utils";

interface ApiCardProps {
  api: ApiConfig;
  onUpdate: (patch: Partial<ApiConfig>) => void;
  onRemove: () => void;
}

export function ApiCard({ api, onUpdate, onRemove }: ApiCardProps) {
  const [open, setOpen] = useState(!api.apiKey);
  const [showKey, setShowKey] = useState(false);
  const preset = PROVIDER_PRESETS[api.provider];
  const ready = Boolean(api.apiKey && api.baseUrl && api.models.length > 0);

  return (
    <Card className="overflow-hidden">
      <Collapsible open={open} onOpenChange={setOpen}>
        <div className="flex items-center gap-3 p-4">
          <CollapsibleTrigger asChild>
            <button className="flex flex-1 items-center gap-3 text-left">
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                  open && "rotate-180",
                )}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold">{api.name}</span>
                  <Badge variant={ready ? "default" : "outline"} className="text-xs">
                    {ready ? "Պատրաստ" : "Կարգավորիր"}
                  </Badge>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {preset.label} · {api.models.length} մոդել
                </p>
              </div>
            </button>
          </CollapsibleTrigger>
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            aria-label="Ջնջել API-ն"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <CollapsibleContent>
          <div className="flex flex-col gap-4 border-t border-border p-4">
            <div className="grid gap-2">
              <Label htmlFor={`name-${api.id}`}>Անուն</Label>
              <Input
                id={`name-${api.id}`}
                value={api.name}
                onChange={(e) => onUpdate({ name: e.target.value })}
                placeholder="Օր. Իմ OpenAI-ը"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor={`key-${api.id}`}>API բանալի</Label>
              <div className="relative">
                <Input
                  id={`key-${api.id}`}
                  type={showKey ? "text" : "password"}
                  value={api.apiKey}
                  onChange={(e) => onUpdate({ apiKey: e.target.value })}
                  placeholder={preset.docsHint}
                  className="pr-10 font-mono"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showKey ? "Թաքցնել բանալին" : "Ցույց տալ բանալին"}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                Բանալին պահվում է միայն քո սարքում, երբեք չի ուղարկվում մեր սերվերներ։
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor={`url-${api.id}`}>Base URL</Label>
              <Input
                id={`url-${api.id}`}
                value={api.baseUrl}
                onChange={(e) => onUpdate({ baseUrl: e.target.value })}
                placeholder="https://api.example.com/v1"
                className="font-mono text-sm"
              />
            </div>

            <div className="grid gap-2">
              <Label>Մոդելներ (անսահմանափակ)</Label>
              <ModelsInput
                models={api.models}
                onChange={(models) => onUpdate({ models })}
                suggestions={preset.suggestedModels}
              />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
