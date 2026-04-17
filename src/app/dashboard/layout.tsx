'use client'

import { Sparkles } from 'lucide-react'
import Link from 'next/link'
import UserMenu from '@/components/shared/UserMenu'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">

      {/* ─── Universal Top Bar (desktop + mobile) ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_1px_12px_rgba(0,0,0,0.05)]"
        style={{ height: 64 }}
      >
        <div className="h-full mx-auto max-w-7xl px-4 lg:px-8 flex items-center justify-between gap-4">

          {/* Logo — always links to home */}
          <Link
            href="/"
            className="flex items-center gap-2.5 no-underline group shrink-0"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-md transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-4 w-4 text-[var(--color-gold)]" />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-primary)]">
              Nimantran
            </span>
          </Link>

          {/* Right — shared UserMenu */}
          <div className="shrink-0">
            <UserMenu compact />
          </div>
        </div>
      </header>

      {/* ─── Main content ─── */}
      <main className="pt-16 min-h-screen">
        {children}
      </main>
    </div>
  )
}
