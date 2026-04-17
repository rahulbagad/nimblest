import { Button } from '@/components/ui/Button'
import { MessageCircle, Lock, Zap, ThumbsUp } from 'lucide-react'

const trustBadges = [
  { icon: Lock, label: 'Secure Payment' },
  { icon: Zap, label: 'Ready in 24hrs' },
  { icon: ThumbsUp, label: 'Satisfaction Guaranteed' },
]

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-light)] px-5 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-white/[0.04] blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[var(--color-gold)]/[0.08] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
          Ready to Create Something{' '}
          <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-gold)]">Unforgettable?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/70">
          Your celebration deserves an invitation that&apos;s as special as the occasion itself. Let&apos;s make it happen.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/templates" variant="white" size="lg">
            Create My Invitation
          </Button>
          <Button href="#" variant="outlineWhite" size="lg">
            <MessageCircle size={18} />
            Chat on WhatsApp
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {trustBadges.map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.label} className="flex items-center gap-2 text-white/50">
                <Icon size={16} />
                <span className="text-sm font-medium">{badge.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
