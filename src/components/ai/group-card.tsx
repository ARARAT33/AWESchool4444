"use client";

import { Trash2, ArrowUp, ArrowDown, Plus } from "lucide-react";
import type { ApiConfig, ApiGroup } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface GroupCardProps {
  group: ApiGroup;
  apis: ApiConfig[];
  onUpdate: (patch: Partial<ApiGroup>) => void;
  onRemove: () => void;
}

export function GroupCard({ group, apis, onUpdate, onRemove }: GroupCardProps) {
  const members = group.memberApiIds
    .map((id) => apis.find((a) => a.id === id))
    .filter(Boolean) as ApiConfig[];
  const available = apis.filter((a) => !group.memberApiIds.includes(a.id));

  function move(index: number, dir: -1 | 1) {
    const next = [...group.memberApiIds];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onUpdate({ memberApiIds: next });
  }

  function removeMember(id: string) {
    onUpdate({ memberApiIds: group.memberApiIds.filter((m) => m !== id) });
  }

  function addMember(id: string) {
    onUpdate({ memberApiIds: [...group.memberApiIds, id] });
  }

  return (
    <Card className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-2">
        <Input
          value={group.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          className="font-semibold"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          aria-label="Ջնջել խումբը"
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-xs text-muted-foreground">
          Հարցումը գնում է հերթով՝ վերևից ներքև։ Եթե առաջինը սխալ տա, ավտոմատ փորձում է հաջորդը։
        </Label>
        {members.length === 0 && (
          <p className="rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground">
            Ավելացրու գոնե մեկ API խմբին։
          </p>
        )}
        <ol className="flex flex-col gap-2">
          {members.map((api, i) => (
            <li
              key={api.id}
              className="flex items-center gap-2 rounded-md border border-border bg-muted/40 p-2"
            >
              <Badge variant="outline" className="shrink-0">
                {i + 1}
              </Badge>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{api.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {api.models[0] ?? "մոդել չկա"}
                </p>
              </div>
              <div className="flex shrink-0 items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label="Վեր"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => move(i, 1)}
                  disabled={i === members.length - 1}
                  aria-label="Վար"
                >
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => removeMember(api.id)}
                  aria-label="Հեռացնել խմբից"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ol>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" disabled={available.length === 0} className="self-start">
              <Plus className="mr-1 h-4 w-4" />
              Ավելացնել API
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {available.map((api) => (
              <DropdownMenuItem key={api.id} onSelect={() => addMember(api.id)}>
                {api.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );
}
