import { Check, Crown, Sparkles, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: '499',
    period: 'one-time',
    description: 'Perfect for birthdays & small events',
    popular: false,
    color: '#8B5CF6',
    features: [
      '1 template design',
      'Customizable text & colors',
      'WhatsApp sharing link',
      'RSVP tracking (up to 100)',
      '1 language',
      'Google Maps embed',
      '6 months active',
    ],
  },
  {
    name: 'Premium',
    icon: Sparkles,
    price: '1,499',
    period: 'one-time',
    description: 'Ideal for weddings & big celebrations',
    popular: true,
    color: '#8B1A1A',
    features: [
      'Premium template design',
      'Full customization',
      'WhatsApp + SMS + Email',
      'Unlimited RSVP tracking',
      'Up to 3 languages',
      'Multi-event support',
      'Background music',
      'Photo gallery',
      'Countdown timer',
      '12 months active',
    ],
  },
  {
    name: 'Royal',
    icon: Crown,
    price: '3,999',
    period: 'one-time',
    description: 'Bespoke design for grand occasions',
    popular: false,
    color: '#D4AF37',
    features: [
      '100% custom design',
      'Dedicated designer',
      'Custom animations',
      'Unlimited everything',
      'Video invitation option',
      'Priority support',
      'Digital envelope with seal',
      '24 months active',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-white px-5 py-20 lg:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-40 -left-20 h-72 w-72 rounded-full bg-[var(--color-primary)]/[0.02] blur-3xl" />
        <div className="absolute bottom-20 -right-20 h-72 w-72 rounded-full bg-[var(--color-gold)]/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Transparent Pricing</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Simple Plans,{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">No</span>{' '}
            Hidden Fees
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            One-time payment. No subscriptions. No per-guest charges.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={`relative overflow-hidden rounded-3xl border p-8 transition-all duration-400 hover:-translate-y-1.5 ${
                  plan.popular
                    ? 'border-[var(--color-primary)]/20 bg-white shadow-[0_8px_40px_rgba(139,26,26,0.08)] ring-2 ring-[var(--color-primary)]/10'
                    : 'border-black/[0.04] bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0">
                    <div className="flex items-center gap-1 rounded-bl-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] px-4 py-2 text-xs font-bold text-white shadow-lg">
                      <Sparkles size={12} /> Most Popular
                    </div>
                  </div>
                )}

                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${plan.color}10` }}
                >
                  <Icon size={24} style={{ color: plan.color }} />
                </div>

                <h3 className="text-xl font-bold text-[var(--color-text)]">{plan.name}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-light)]">{plan.description}</p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-sm text-[var(--color-text-muted)]">&#8377;</span>
                  <span className="text-4xl font-bold text-[var(--color-text)]">{plan.price}</span>
                  <span className="text-sm text-[var(--color-text-muted)]">/ {plan.period}</span>
                </div>

                <div className="my-6 h-px bg-gradient-to-r from-transparent via-black/[0.06] to-transparent" />

                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                      <div
                        className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${plan.color}10` }}
                      >
                        <Check size={11} style={{ color: plan.color }} strokeWidth={3} />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button href="#" block variant={plan.popular ? 'primary' : 'outline'}>
                    {plan.popular ? 'Choose Premium' : `Get ${plan.name}`}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[var(--color-text-muted)]">
          All plans include GST. Secure payment via Razorpay. UPI, cards, net banking accepted.
        </p>
      </div>
    </section>
  )
}
