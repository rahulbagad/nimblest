'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Star, ChevronDown } from 'lucide-react'

const stats = [
  { value: '10K+', label: 'Happy Families' },
  { value: '200+', label: 'Templates' },
  { value: '4.9', label: 'Rating', icon: true },
  { value: '15+', label: 'Languages' },
]

const floatingSymbols = [
  { char: '🪔', top: '8%', left: '6%', size: 'text-2xl', delay: '0s' },
  { char: '✦', top: '15%', right: '8%', size: 'text-xl', delay: '1s' },
  { char: '❋', top: '35%', left: '4%', size: 'text-lg', delay: '2s' },
  { char: '✧', top: '25%', right: '5%', size: 'text-lg', delay: '0.5s' },
  { char: '🪷', top: '45%', right: '6%', size: 'text-2xl', delay: '1.5s' },
]

const previewCards = [
  {
    emoji: '💍',
    title: 'Wedding',
    subtitle: 'Priya & Arjun',
    gradient: 'linear-gradient(135deg, #5C0E0E, #8B1A1A, #D4AF37)',
    rotate: '-6deg',
  },
  {
    emoji: '🎂',
    title: 'Birthday',
    subtitle: 'Aarav turns 5!',
    gradient: 'linear-gradient(135deg, #EC4899, #F97316)',
    rotate: '0deg',
  },
  {
    emoji: '🥂',
    title: 'Anniversary',
    subtitle: '25 Golden Years',
    gradient: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    rotate: '6deg',
  },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.9s cubic-bezier(0.4,0,0.2,1), transform 0.9s cubic-bezier(0.4,0,0.2,1)'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[var(--color-cream)] via-white to-white px-5 pt-32 pb-20 lg:pt-40"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[var(--color-primary)]/[0.04] to-[var(--color-rose)]/[0.06] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[var(--color-gold)]/[0.08] to-[var(--color-primary)]/[0.03] blur-3xl" />
      </div>

      {/* Floating decorative symbols */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingSymbols.map((s, i) => (
          <span
            key={i}
            className={`absolute ${s.size} opacity-15 animate-float-slow text-[var(--color-primary)]`}
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              animationDelay: s.delay,
            } as React.CSSProperties}
          >
            {s.char}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          {/* Trust badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-50/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Trusted by 10,000+ Indian families
          </div>

          {/* Main heading */}
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.15] text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
            Beautiful Digital{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.15em] text-[var(--color-primary)]">
              Invitations
            </span>
            {' '}for Every Celebration
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-light)]">
            From grand weddings to intimate birthdays — create stunning, shareable invitations in Hindi, English, Tamil, Telugu & 15+ Indian languages. Share via WhatsApp in seconds.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/templates" size="lg">
              Browse Templates
            </Button>
            <Button href="#how-it-works" variant="ghost" size="lg">
              View Live Demo
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl px-4 py-5 text-center shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-[var(--color-primary)]">
                {stat.value}
                {stat.icon && <Star size={14} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />}
              </div>
              <div className="mt-1 text-xs text-[var(--color-text-muted)]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Preview cards */}
        <div className="relative mx-auto mt-16 hidden h-64 max-w-lg lg:block">
          {previewCards.map((card, i) => (
            <div
              key={card.title}
              className="absolute w-44 overflow-hidden rounded-2xl border border-white/40 bg-white/60 shadow-xl backdrop-blur-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              style={{
                rotate: card.rotate,
                top: i === 1 ? '0' : '12%',
                left: `${i * 33}%`,
                animationDelay: `${i * 0.3}s`,
                animation: 'floatSlow 8s ease-in-out infinite',
              }}
            >
              <div
                className="flex flex-col items-center justify-center px-5 py-6 text-white"
                style={{ background: card.gradient }}
              >
                <span className="text-3xl mb-1">{card.emoji}</span>
                <span className="font-[family-name:var(--font-heading)] text-sm font-semibold">{card.title}</span>
              </div>
              <div className="px-4 py-3 text-center">
                <span className="text-xs font-medium text-[var(--color-text)]">{card.subtitle}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center lg:mt-6">
          <a
            href="#occasions"
            className="group flex animate-bounce flex-col items-center gap-1 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
          >
            <span className="text-xs font-medium">Scroll to explore</span>
            <ChevronDown size={18} className="transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
