"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Settings2, Users, Home, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Գլխավոր", icon: Home },
  { href: "/chat", label: "AI զրույց", icon: MessageSquare },
  { href: "/messenger", label: "AWEp2p", icon: Users },
  { href: "/settings", label: "AI կարգ.", icon: Settings2 },
  { href: "/profile", label: "Պրոֆիլ", icon: User },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function AppShell({
  children,
  fill = false,
}: {
  children: React.ReactNode;
  /** When true, the content area does not scroll (used by the chat page). */
  fill?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-dvh w-full flex-col md:flex-row">
      {/* Desktop rail */}
      <nav className="hidden shrink-0 flex-col gap-1 border-r border-border bg-card p-3 md:flex md:w-56">
        <Link href="/" className="mb-4 flex items-center gap-2 px-2 py-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
            A
          </span>
          <span className="text-lg font-bold tracking-tight">AWE</span>
        </Link>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Content */}
      <main className={cn("min-h-0 flex-1", fill ? "overflow-hidden" : "overflow-y-auto pb-16 md:pb-0")}>
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card/95 backdrop-blur md:hidden">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
