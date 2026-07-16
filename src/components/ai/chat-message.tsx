"use client";

import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User, AlertTriangle } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/lib/types";
import { cn } from "@/lib/utils";

function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre className="my-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-sm">
      {children}
    </pre>
  );
}

export const ChatMessageBubble = memo(function ChatMessageBubble({
  message,
  streaming,
}: {
  message: ChatMessageType;
  streaming?: boolean;
}) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full gap-3", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          {message.error ? <AlertTriangle className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>
      )}

      <div className={cn("flex min-w-0 max-w-[85%] flex-col gap-1", isUser && "items-end")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
            isUser
              ? "rounded-br-sm bg-primary text-primary-foreground"
              : message.error
                ? "rounded-bl-sm border border-destructive/40 bg-destructive/10 text-foreground"
                : "rounded-bl-sm bg-muted text-foreground",
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          ) : (
            <div className="prose prose-sm max-w-none break-words dark:prose-invert prose-p:my-2 prose-pre:my-0 prose-pre:bg-transparent prose-pre:p-0 prose-headings:mt-3 prose-headings:mb-1">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{ pre: ({ children }) => <CodeBlock>{children}</CodeBlock> }}
              >
                {message.content || (streaming ? "…" : "")}
              </ReactMarkdown>
              {streaming && (
                <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-foreground/60 align-middle" />
              )}
            </div>
          )}
        </div>
        {!isUser && message.modelName && !message.error && (
          <span className="px-1 text-xs text-muted-foreground">{message.modelName}</span>
        )}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  );
});
