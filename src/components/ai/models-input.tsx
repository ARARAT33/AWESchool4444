"use client";

import { useState, type KeyboardEvent } from "react";
import { X, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ModelsInputProps {
  models: string[];
  onChange: (models: string[]) => void;
  suggestions?: string[];
}

/** Add an unlimited number of model names to a single API. */
export function ModelsInput({ models, onChange, suggestions = [] }: ModelsInputProps) {
  const [draft, setDraft] = useState("");

  function add(name: string) {
    const value = name.trim();
    if (!value || models.includes(value)) return;
    onChange([...models, value]);
    setDraft("");
  }

  function remove(name: string) {
    onChange(models.filter((m) => m !== name));
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(draft);
    }
  }

  const openSuggestions = suggestions.filter((s) => !models.includes(s));

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {models.length === 0 && (
          <span className="text-sm text-muted-foreground">Մոդել դեռ ավելացված չէ</span>
        )}
        {models.map((m) => (
          <Badge key={m} variant="secondary" className="gap-1 pr-1 text-sm">
            {m}
            <button
              type="button"
              onClick={() => remove(m)}
              className="rounded-full p-0.5 hover:bg-muted-foreground/20"
              aria-label={`Հեռացնել ${m}`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Գրիր մոդելի անունը և սեղմիր Enter"
        />
        <Button type="button" variant="outline" size="icon" onClick={() => add(draft)}>
          <Plus className="h-4 w-4" />
          <span className="sr-only">Ավելացնել մոդել</span>
        </Button>
      </div>
      {openSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {openSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              className="rounded-md border border-dashed border-border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
