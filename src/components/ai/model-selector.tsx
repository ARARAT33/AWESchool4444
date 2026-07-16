"use client";

import Link from "next/link";
import { Check, ChevronsUpDown, Layers, KeyRound, Settings2 } from "lucide-react";
import type { ApiConfig, ApiGroup, ModelSelection } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ModelSelectorProps {
  apis: ApiConfig[];
  groups: ApiGroup[];
  selection: ModelSelection | null;
  label: string;
  onSelect: (selection: ModelSelection) => void;
}

function isActiveApi(sel: ModelSelection | null, apiId: string, model: string) {
  return sel?.kind === "api" && sel.apiId === apiId && sel.model === model;
}

export function ModelSelector({ apis, groups, selection, label, onSelect }: ModelSelectorProps) {
  const usable = apis.filter((a) => a.apiKey && a.models.length > 0);
  const usableGroups = groups.filter((g) => g.memberApiIds.length > 0);
  const empty = usable.length === 0 && usableGroups.length === 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="max-w-[70vw] gap-2 md:max-w-xs">
          <span className="truncate">{label}</span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        {empty ? (
          <div className="p-2">
            <p className="mb-2 px-2 text-sm text-muted-foreground text-pretty">
              Դեռ API չկա։ Ավելացրու քո բանալին՝ սկսելու համար։
            </p>
            <Button asChild size="sm" className="w-full">
              <Link href="/settings">
                <Settings2 className="mr-1 h-4 w-4" /> Բացել կարգավորումները
              </Link>
            </Button>
          </div>
        ) : (
          <>
            {usableGroups.length > 0 && (
              <>
                <DropdownMenuLabel className="flex items-center gap-1.5 text-xs">
                  <Layers className="h-3.5 w-3.5" /> Խմբեր (fallback)
                </DropdownMenuLabel>
                {usableGroups.map((g) => (
                  <DropdownMenuItem
                    key={g.id}
                    onSelect={() => onSelect({ kind: "group", groupId: g.id })}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selection?.kind === "group" && selection.groupId === g.id
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />
                    <span className="truncate">{g.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {g.memberApiIds.length}
                    </span>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
              </>
            )}

            <DropdownMenuLabel className="flex items-center gap-1.5 text-xs">
              <KeyRound className="h-3.5 w-3.5" /> Մոդելներ
            </DropdownMenuLabel>
            {usable.map((api) => (
              <DropdownMenuSub key={api.id}>
                <DropdownMenuSubTrigger>
                  <span className="truncate">{api.name}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="max-h-72 overflow-y-auto">
                  {api.models.map((model) => (
                    <DropdownMenuItem
                      key={model}
                      onSelect={() => onSelect({ kind: "api", apiId: api.id, model })}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          isActiveApi(selection, api.id, model) ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <span className="truncate font-mono text-xs">{model}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            ))}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
