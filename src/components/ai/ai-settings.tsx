"use client";

import { useState, useEffect } from "react";
import { Plus, Sparkles, RotateCcw, KeyRound, Layers, Loader2 } from "lucide-react";
import { useAiConfig, DEFAULT_SYSTEM_PROMPT } from "@/lib/ai/use-ai-config";
import { PROVIDER_PRESETS, PROVIDER_ORDER } from "@/lib/ai/providers";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ApiCard } from "./api-card";
import { GroupCard } from "./group-card";
import { useTranslation } from "@/hooks/use-translation";

export function AiSettings() {
  const { t } = useTranslation();
  const {
    apis,
    groups,
    systemPrompt,
    hydrated,
    addApi,
    updateApi,
    removeApi,
    addGroup,
    updateGroup,
    removeGroup,
    setSystemPrompt,
  } = useAiConfig();

  const [tab, setTab] = useState("apis");

  // Ensure the component waits for hydration before rendering content that relies on local storage
  if (!hydrated) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
        <span className="ml-2">Բեռնվում է…</span>
      </div>
    );
  }

  // Թարգմանությունների ապահով fallback տարբերակներ
  const systemPromptLabel = t('ai.settings.system_prompt_label') !== 'ai.settings.system_prompt_label' 
    ? t('ai.settings.system_prompt_label') 
    : 'Ուսուցչի բնավորությունը (system prompt)';

  const resetLabel = t('reset') !== 'reset' ? t('reset') : 'Վերականգնել';

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 pb-24 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-balance">AI կարգավորումներ</h1>
        <p className="text-sm text-muted-foreground text-pretty">
          Ավելացրու քո սեփական API բանալիները, ստեղծիր անսահմանափակ մոդելներ և խմբեր՝
          ավտոմատ պահեստային անցումով (fallback)։ Ամեն ինչ պահվում է միայն քո սարքում։
        </p>
      </header>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="apis" className="gap-1.5">
            <KeyRound className="h-4 w-4" /> API-ներ
          </TabsTrigger>
          <TabsTrigger value="groups" className="gap-1.5">
            <Layers className="h-4 w-4" /> Խմբեր
          </TabsTrigger>
          <TabsTrigger value="prompt" className="gap-1.5">
            <Sparkles className="h-4 w-4" /> Ուսուցիչ
          </TabsTrigger>
        </TabsList>

        {/* ------------------------- APIs ------------------------- */}
        <TabsContent value="apis" className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              {apis.length} API {apis.length === 1 ? "աղբյուր" : "աղբյուր"}
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-1 h-4 w-4" /> Ավելացնել API
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {PROVIDER_ORDER.map((kind) => (
                  <DropdownMenuItem key={kind} onSelect={() => addApi(kind)}>
                    {PROVIDER_PRESETS[kind].label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {apis.length === 0 ? (
            <Card className="flex flex-col items-center gap-3 border-dashed p-8 text-center">
              <KeyRound className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className="font-medium">Դեռ API չկա</p>
                <p className="text-sm text-muted-foreground text-pretty">
                  Ավելացրու քո առաջին API բանալին՝ սկսելու համար։ Աջակցվում են OpenAI,
                  Anthropic, Google, Z.AI և ցանկացած OpenAI-համատեղելի endpoint։
                </p>
              </div>
            </Card>
          ) : (
            apis.map((api) => (
              <ApiCard
                key={api.id}
                api={api}
                onUpdate={(patch) => updateApi(api.id, patch)}
                onRemove={() => removeApi(api.id)}
              />
            ))
          )}
        </TabsContent>

        {/* ------------------------ Groups ------------------------ */}
        <TabsContent value="groups" className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              Խմբերն ապահովում են ավտոմատ պահեստային անցում մի քանի API-ների միջև։
            </p>
            <Button size="sm" onClick={() => addGroup()} disabled={apis.length === 0}>
              <Plus className="mr-1 h-4 w-4" /> Նոր խումբ
            </Button>
          </div>

          {apis.length === 0 ? (
            <Card className="border-dashed p-6 text-center text-sm text-muted-foreground">
              {t('ai.settings.add_api_first')}
            </Card>
          ) : groups.length === 0 ? (
            <Card className="flex flex-col items-center gap-3 border-dashed p-8 text-center">
              <Layers className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className="font-medium">{t('ai.settings.no_groups')}</p>
                <p className="text-sm text-muted-foreground text-pretty">
                  {t('ai.settings.create_group_desc')}
                </p>
              </div>
            </Card>
          ) : (
            groups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                apis={apis}
                onUpdate={(patch) => updateGroup(group.id, patch)}
                onRemove={() => removeGroup(group.id)}
              />
            ))
          )}
        </TabsContent>

        {/* ------------------------ Prompt ------------------------ */}
        <TabsContent value="prompt" className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="system-prompt">{systemPromptLabel}</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSystemPrompt(DEFAULT_SYSTEM_PROMPT)}
              >
                <RotateCcw className="mr-1 h-4 w-4" /> {resetLabel}
              </Button>
            </div>
            <Textarea
              id="system-prompt"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={14}
              className="font-mono text-sm leading-relaxed"
            />
            <p className="text-xs text-muted-foreground text-pretty">
              Այս հրահանգը սահմանում է, թե ինչպես է AI-ն սովորեցնում։ Կանխադրվածը կարգավորված է
              որպես համբերատար, բարի ուսուցիչ, որը բացատրում է ամենալավ և ամենապարզ ձևով։
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}