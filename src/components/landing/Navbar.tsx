'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sparkles } from 'lucide-react'
import UserMenu from '@/components/shared/UserMenu'

const navLinks = [
  { label: 'Templates', href: '#templates' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_20px_rgba(0,0,0,0.06)] py-2.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 no-underline group shrink-0">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-md transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[var(--color-gold)]" />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-primary)]">
            Nimantran
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-[var(--color-text-light)] transition-all duration-200 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/[0.04]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop — shared UserMenu */}
        <div className="hidden lg:block">
          <UserMenu />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.06] bg-white/80 backdrop-blur-lg lg:hidden transition-all hover:border-[var(--color-primary)]/20"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 top-0 z-40 flex flex-col bg-white/95 backdrop-blur-xl lg:hidden animate-[fadeInDown_0.3s_ease]">
          {/* Mobile menu header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <Link href="/" className="flex items-center gap-2.5 no-underline" onClick={() => setMobileOpen(false)}>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-md">
                <Sparkles className="h-4 w-4 text-[var(--color-gold)]" />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-primary)]">
                Nimantran
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.06] hover:bg-gray-50"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex flex-1 flex-col gap-1 px-5 pt-4 overflow-y-auto">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-5 py-3.5 text-base font-medium text-[var(--color-text)] transition-all hover:bg-[var(--color-cream)] hover:text-[var(--color-primary)]"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </a>
            ))}

            {/* Auth section — shared UserMenu */}
            <div className="mt-6 pb-6">
              <UserMenu />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
