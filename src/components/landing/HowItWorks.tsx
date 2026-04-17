import { LayoutTemplate, Pencil, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const steps = [
  {
    number: '01',
    icon: LayoutTemplate,
    title: 'Pick a Template',
    description: "Browse our collection and choose a design that resonates with your celebration's vibe and style.",
    color: '#8B1A1A',
    emoji: '🎨',
  },
  {
    number: '02',
    icon: Pencil,
    title: 'Customize It',
    description: 'Add your details — names, date, venue, photos, music. Adjust colors, fonts & language. Make it yours.',
    color: '#D4AF37',
    emoji: '✏️',
  },
  {
    number: '03',
    icon: Share2,
    title: 'Share & Track',
    description: 'Get your unique link. Share on WhatsApp, track RSVPs, manage your guest list — all from one dashboard.',
    color: '#065F46',
    emoji: '🚀',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-white px-5 py-20 lg:py-28 overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="section-badge mb-4">Simple Process</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Ready in{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">3 Simple</span>{' '}
            Steps
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            No design skills needed. Just pick, customize, and share.
          </p>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="group relative flex flex-col items-center text-center">
                <div
                  className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                  style={{ backgroundColor: `${step.color}08`, border: `2px solid ${step.color}15` }}
                >
                  <Icon size={36} style={{ color: step.color }} />
                  <span
                    className="absolute -top-2.5 -right-2.5 flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold text-white shadow-md"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </span>
                  <span className="absolute -bottom-2 text-lg">{step.emoji}</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text)]">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-text-light)]">{step.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-14 text-center">
          <Button href="/templates" size="lg">Start Creating — It&apos;s Easy!</Button>
        </div>
      </div>
    </section>
  )
}
