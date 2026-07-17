'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home, MessageSquare, Code2, BookOpen, Radio, Settings, Send,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useProgressStore } from '@/lib/store/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export const SIDEBAR_NAV = [
  { href: '/', label: 'Գլխավոր', labelEn: 'Home', icon: Home },
  { href: '/chat', label: 'AI զրույց', labelEn: 'AI Chat', icon: MessageSquare },
  { href: '/ide', label: 'IDE', labelEn: 'IDE', icon: Code2 },
  { href: '/lessons', label: 'Դասեր', labelEn: 'Lessons', icon: BookOpen },
  { href: '/messenger', label: 'P2P Messenger', labelEn: 'P2P Messenger', icon: Radio },
  { href: '/settings', label: 'Կարգավորումներ', labelEn: 'Settings', icon: Settings },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname.startsWith(href)
}

export function SidebarNav() {
  const pathname = usePathname()
  const progress = useProgressStore()
  const initials = (progress.userName || 'A').slice(0, 2).toUpperCase()

  return (
    <nav className="hidden h-full w-60 shrink-0 flex-col border-r border-border bg-card md:flex">
      <Link href="/" className="flex items-center gap-2 border-b border-border px-4 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-bold text-primary-foreground">
          A
        </span>
        <div>
          <h1 className="text-base font-bold leading-tight">AWESchool</h1>
          <p className="text-[11px] text-muted-foreground">AI ուսուցիչ</p>
        </div>
      </Link>

      <div className="flex-1 space-y-1 p-3">
        {SIDEBAR_NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition',
                active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          )
        })}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <Avatar className="h-9 w-9">
            {progress.telegramPhoto ? <AvatarImage src={progress.telegramPhoto} alt={progress.userName} /> : null}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{progress.userName || 'Ուսանող'}</p>
            <p className="text-[11px] text-muted-foreground">{progress.totalPoints} միավոր</p>
          </div>
        </div>
      </div>
    </nav>
  )
}

export function MobileNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card/95 backdrop-blur md:hidden">
      {SIDEBAR_NAV.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href)
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition',
              active ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <Icon className="h-5 w-5" />
            {label.split(' ')[0]}
          </Link>
        )
      })}
    </nav>
  )
}
