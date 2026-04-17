'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LayoutGrid, Settings, LogOut, Plus, ChevronDown, CreditCard } from 'lucide-react'

interface UserMenuProps {
  /** compact = avatar only (no "Create" button), used in dashboard top bar */
  compact?: boolean
}

export default function UserMenu({ compact = false }: UserMenuProps) {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userInitial, setUserInitial] = useState('')
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/user/profile')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.user) {
          setIsLoggedIn(true)
          const name = data.user.name || data.user.phone || ''
          setUserInitial(name.charAt(0).toUpperCase())
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleLogout() {
    document.cookie = 'nimantran_token=; path=/; max-age=0'
    setIsLoggedIn(false)
    setOpen(false)
    router.push('/')
    router.refresh()
  }

  if (loading) {
    return <div className="w-28 h-9 rounded-full bg-black/[0.04] animate-pulse" />
  }

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2.5">
        <Link
          href="/login"
          className="px-4 py-2 rounded-full text-sm font-semibold text-[var(--color-primary)] border border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/[0.05] transition-all whitespace-nowrap"
        >
          Login
        </Link>
        {!compact && (
          <Link
            href="/dashboard/templates"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-sm hover:shadow-md hover:-translate-y-px transition-all whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Invitation
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2.5">
      {/* Create button — always shown when logged in on non-compact */}
      {!compact && (
        <Link
          href="/dashboard/templates"
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-sm hover:shadow-md hover:-translate-y-px transition-all whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Create Invitation
        </Link>
      )}

      {/* Avatar + dropdown */}
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border border-black/[0.08] bg-white hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-cream)]/60 transition-all cursor-pointer shadow-sm"
        >
          <div className="w-7 h-7 rounded-full bg-[var(--color-cream)] border border-black/[0.08] overflow-hidden flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect width="36" height="36" fill="#f5ece4"/>
              <circle cx="18" cy="14" r="6" fill="#c8a882"/>
              <ellipse cx="18" cy="28" rx="11" ry="7" fill="#c8a882"/>
            </svg>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-[var(--color-text-muted)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-full mt-2.5 w-52 bg-white rounded-2xl border border-black/[0.06] shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-2 z-20 animate-[fadeInScale_0.15s_ease]">
              {/* User badge */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 mb-1">
                <div className="w-9 h-9 rounded-full bg-[var(--color-cream)] border border-black/[0.08] overflow-hidden flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <rect width="36" height="36" fill="#f5ece4"/>
                    <circle cx="18" cy="14" r="6" fill="#c8a882"/>
                    <ellipse cx="18" cy="28" rx="11" ry="7" fill="#c8a882"/>
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--color-text)] truncate">My Account</p>
                  <p className="text-[11px] text-[var(--color-text-muted)] truncate">Nimantran</p>
                </div>
              </div>

              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-cream)]/60 hover:text-[var(--color-primary)] transition-colors"
              >
                <LayoutGrid className="w-4 h-4 text-[var(--color-text-muted)]" />
                My Invitations
              </Link>

              <Link
                href="/dashboard/purchases"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-cream)]/60 hover:text-[var(--color-primary)] transition-colors"
              >
                <CreditCard className="w-4 h-4 text-[var(--color-text-muted)]" />
                Purchases
              </Link>

              <Link
                href="/dashboard/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-cream)]/60 hover:text-[var(--color-primary)] transition-colors"
              >
                <Settings className="w-4 h-4 text-[var(--color-text-muted)]" />
                Settings
              </Link>

              <div className="mx-3 my-1.5 border-t border-black/[0.05]" />

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
