'use client'

import { useEffect } from 'react'
import { SidebarNav, MobileNav } from '@/components/sidebar-nav'
import { useProgressStore } from '@/lib/store/progress'

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-dvh w-full flex-col md:flex-row">
      <SidebarNav />
      <main className="min-h-0 flex-1 overflow-y-auto pb-16 md:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  )
}
