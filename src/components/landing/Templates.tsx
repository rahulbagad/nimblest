'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, ArrowRight } from 'lucide-react'

const filters = ['All', 'Wedding', 'Birthday', 'Anniversary', 'Engagement', 'Other']

const templates = [
  {
    id: 'royal-rajwada',
    name: 'Royal Rajwada',
    description: 'Majestic palace-inspired design with gold accents',
    category: 'Wedding',
    badge: 'Popular',
    badgeColor: '#D4AF37',
    couple: 'Priya & Arjun',
    date: '24 Dec 2026',
    colors: ['#8B1A1A', '#D4AF37', '#5C0E0E'],
    previewBg: 'linear-gradient(135deg, #5C0E0E 0%, #8B1A1A 50%, #3a0707 100%)',
    previewEmoji: '🏰',
    previewAccent: '#D4AF37',
    href: '/templates',
  },
  {
    id: 'pushpa-mala',
    name: 'Pushpa Mala',
    description: 'Delicate floral garland design with soft pastels',
    category: 'Wedding',
    badge: 'New',
    badgeColor: '#10B981',
    couple: 'Meera & Karan',
    date: '14 Feb 2026',
    colors: ['#EC4899', '#F9A8D4', '#BE185D'],
    previewBg: 'linear-gradient(135deg, #FDF2F8 0%, #FBCFE8 50%, #F9A8D4 100%)',
    previewEmoji: '🌸',
    previewAccent: '#EC4899',
    href: '#',
  },
  {
    id: 'temple-bells',
    name: 'Temple Bells',
    description: 'South Indian temple-inspired with banana leaves & kolam',
    category: 'Wedding',
    badge: null,
    badgeColor: null,
    couple: 'Lakshmi & Venkat',
    date: '15 Jan 2026',
    colors: ['#065F46', '#D4AF37', '#064E3B'],
    previewBg: 'linear-gradient(135deg, #064E3B 0%, #065F46 50%, #022C22 100%)',
    previewEmoji: '🕌',
    previewAccent: '#D4AF37',
    href: '#',
  },
  {
    id: 'rangeen-jashn',
    name: 'Rangeen Jashn',
    description: "Colorful & playful design perfect for kids' birthdays",
    category: 'Birthday',
    badge: 'Fun',
    badgeColor: '#F59E0B',
    couple: 'Aarav turns 5',
    date: null,
    colors: ['#F59E0B', '#EF4444', '#3B82F6'],
    previewBg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 50%, #FCD34D 100%)',
    previewEmoji: '🎈',
    previewAccent: '#EF4444',
    href: '#',
  },
  {
    id: 'golden-milestone',
    name: 'Golden Milestone',
    description: 'Elegant & sophisticated for milestone birthday celebrations',
    category: 'Birthday',
    badge: null,
    badgeColor: null,
    couple: '50th Birthday Celebration',
    date: null,
    colors: ['#92400E', '#D4AF37', '#78350F'],
    previewBg: 'linear-gradient(135deg, #78350F 0%, #92400E 50%, #451a03 100%)',
    previewEmoji: '🎂',
    previewAccent: '#D4AF37',
    href: '#',
  },
  {
    id: 'silver-jubilee',
    name: 'Silver Jubilee',
    description: 'Timeless silver-themed design for 25th anniversaries',
    category: 'Anniversary',
    badge: 'Elegant',
    badgeColor: '#6B7280',
    couple: '25 Years of Love',
    date: null,
    colors: ['#6B7280', '#C0C0C0', '#374151'],
    previewBg: 'linear-gradient(135deg, #374151 0%, #6B7280 50%, #1F2937 100%)',
    previewEmoji: '🥈',
    previewAccent: '#C0C0C0',
    href: '/templates',
  },
  {
    id: 'roka-celebrations',
    name: 'Roka Celebrations',
    description: 'Joyful engagement/roka design with festive vibes',
    category: 'Engagement',
    badge: 'New',
    badgeColor: '#10B981',
    couple: 'Ananya 💍 Rohit',
    date: 'She said yes!',
    colors: ['#7C3AED', '#C4B5FD', '#5B21B6'],
    previewBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 50%, #4C1D95 100%)',
    previewEmoji: '💍',
    previewAccent: '#C4B5FD',
    href: '#',
  },
  {
    id: 'shubh-griha-pravesh',
    name: 'Shubh Griha Pravesh',
    description: 'Warm housewarming invite with kalash & rangoli motifs',
    category: 'Other',
    badge: null,
    badgeColor: null,
    couple: 'Griha 🏠 Pravesh',
    date: 'New Beginnings',
    colors: ['#F97316', '#FBBF24', '#DC2626'],
    previewBg: 'linear-gradient(135deg, #7C2D12 0%, #EA580C 50%, #431407 100%)',
    previewEmoji: '🪔',
    previewAccent: '#FBBF24',
    href: '#',
  },
]

export default function Templates() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? templates : templates.filter((t) => t.category === active)

  return (
    <section id="templates" className="relative bg-[var(--color-cream)] px-5 py-20 lg:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[var(--color-gold)]/[0.04] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="section-badge mb-4">Handcrafted Designs</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Choose Your{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Perfect</span>{' '}
            Template
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            Each template is lovingly designed with Indian aesthetics. Customize colors, fonts, language, and content to make it uniquely yours.
          </p>
        </div>

        {/* Filter pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                active === f
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-[0_4px_12px_rgba(139,26,26,0.2)]'
                  : 'border-black/[0.06] bg-white text-[var(--color-text-light)] hover:border-[var(--color-primary)]/20 hover:text-[var(--color-primary)] hover:shadow-sm'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Template grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative h-52 overflow-hidden" style={{ background: t.previewBg }}>
                {t.badge && (
                  <span
                    className="absolute top-3 right-3 z-10 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg"
                    style={{ backgroundColor: t.badgeColor ?? '#D4AF37' }}
                  >
                    {t.badge}
                  </span>
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <span className="mb-1 text-4xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
                    {t.previewEmoji}
                  </span>
                  <div className="h-px w-10 rounded-full my-2" style={{ backgroundColor: `${t.previewAccent}80` }} />
                  <span className="font-[family-name:var(--font-heading)] text-sm font-semibold" style={{ color: t.previewAccent }}>
                    {t.couple}
                  </span>
                  {t.date && (
                    <span className="mt-1 text-xs opacity-70" style={{ color: t.previewAccent }}>
                      {t.date}
                    </span>
                  )}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
                  <Link
                    href={t.href}
                    className="flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-[var(--color-text)] shadow-lg transition-transform hover:scale-105"
                  >
                    <Eye size={14} /> Preview
                  </Link>
                  <Link
                    href={t.href}
                    className="flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105"
                  >
                    Use Template
                  </Link>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-[family-name:var(--font-heading)] font-bold text-[var(--color-text)]">{t.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-light)]">{t.description}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="rounded-full bg-[var(--color-cream)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]">
                    {t.category}
                  </span>
                  <div className="flex gap-1">
                    {t.colors.map((c) => (
                      <span key={c} className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom CTA */}
        <div className="mt-12 text-center">
          <p className="text-[var(--color-text-light)] mb-3">
            Can&apos;t find your style? Tell us your vision — we&apos;ll craft it for you.
          </p>
          <Link
            href="/templates"
            className="group inline-flex items-center gap-2 font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
          >
            View All Templates
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
