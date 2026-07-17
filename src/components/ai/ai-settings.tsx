"use client";

import { useState, useEffect } from "react";
import { Plus, Sparkles, RotateCcw, KeyRound, Layers, Loader2, Github } from "lucide-react";
import { useAiConfig, DEFAULT_SYSTEM_PROMPT, PERSONA_PRESETS } from "@/lib/ai/use-ai-config";
import { PROVIDER_PRESETS, PROVIDER_ORDER } from "@/lib/ai/providers";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bot } from "lucide-react";
import { ApiCard } from "./api-card";
import { GroupCard } from "./group-card";
import { useTranslation } from "@/hooks/use-translation";
import type { PersonaId } from "@/lib/ai/use-ai-config";

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export function AiSettings() {
  const { t } = useTranslation();
  const {
    apis,
    groups,
    systemPrompt,
    persona,
    hydrated,
    addApi,
    updateApi,
    removeApi,
    addGroup,
    updateGroup,
    removeGroup,
    setSystemPrompt,
    setPersona,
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
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="apis" className="gap-1.5">
            <KeyRound className="h-4 w-4" /> API-ներ
          </TabsTrigger>
          <TabsTrigger value="groups" className="gap-1.5">
            <Layers className="h-4 w-4" /> Խմբեր
          </TabsTrigger>
          <TabsTrigger value="persona" className="gap-1.5">
            <Bot className="h-4 w-4" /> Բնավորություն
          </TabsTrigger>
          <TabsTrigger value="github" className="gap-1.5">
            <GitHubIcon className="h-4 w-4" /> GitHub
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

        {/* ------------------------ Persona ------------------------ */}
        <TabsContent value="persona" className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(PERSONA_PRESETS).map(([key, preset]) => (
              <Card
                key={key}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  persona === key ? 'ring-2 ring-violet-500 bg-violet-50' : ''
                }`}
                onClick={() => setPersona(key as PersonaId)}
              >
                <h3 className="font-semibold text-sm">{preset.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{preset.description}</p>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Բնավորությունը փոխելուց համակարգի prompt-ը ավտոմատ փոխվում է։
          </p>
        </TabsContent>

        {/* ------------------------ GitHub ------------------------ */}
        <TabsContent value="github" className="mt-4 flex flex-col gap-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-2">GitHub ինտեգրացիա</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Կցիր քո GitHub տոքենը՝ կոդը commit և push անելու համար։
            </p>
            <div className="space-y-3">
              <div>
                <Label>GitHub Personal Access Token</Label>
                <Input
                  type="password"
                  placeholder="ghp_..."
                  className="font-mono text-sm"
                />
              </div>
              <div>
                <Label>Repo URL (կլոնի համար)</Label>
                <Input
                  placeholder="https://github.com/username/repo.git"
                  className="font-mono text-sm"
                />
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">Կլոնավորել</Button>
                <Button size="sm" variant="outline" className="flex-1">Commit + Push</Button>
              </div>
            </div>
          </Card>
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