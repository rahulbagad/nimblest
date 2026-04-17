import { X, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const paperCosts = [
  { item: 'Design & Typesetting', cost: '₹5,000' },
  { item: 'Printing (200 cards)', cost: '₹15,000' },
  { item: 'Envelopes & Packaging', cost: '₹3,000' },
  { item: 'Courier / Hand Delivery', cost: '₹5,000' },
]

const digitalFeatures = [
  'No printing or delivery costs',
  'Real-time RSVP tracking',
  'Share via WhatsApp instantly',
  'Update info anytime',
  'Music, maps & animations',
  "Always on guest's phone",
  'Eco-friendly 🌿',
]

export default function Comparison() {
  return (
    <section className="relative bg-[var(--color-cream)] px-5 py-20 lg:py-28 overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Smart Choice</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Paper vs{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Digital</span>
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            We love tradition. But sometimes, the smarter choice is also the beautiful one.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          {/* Paper */}
          <div className="relative overflow-hidden rounded-3xl border border-red-100 bg-white p-8 shadow-[var(--shadow-card)]">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-red-300 to-red-500" />
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-2xl">📜</div>
              <div>
                <h3 className="text-lg font-bold text-[var(--color-text)]">Paper Invitation</h3>
                <p className="text-sm text-red-500">Approx. cost for 200 guests</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {paperCosts.map((row) => (
                <div key={row.item} className="flex items-center justify-between rounded-xl bg-red-50/50 px-4 py-2.5">
                  <div className="flex items-center gap-2 text-sm text-[var(--color-text-light)]">
                    <X size={14} className="text-red-400" />
                    {row.item}
                  </div>
                  <span className="text-sm font-semibold text-red-600">{row.cost}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-red-50 px-5 py-3 flex items-center justify-between">
              <span className="font-semibold text-[var(--color-text)]">Total Cost</span>
              <span className="text-xl font-bold text-red-600">~₹28,000</span>
            </div>
          </div>

          {/* Digital */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--color-primary)]/15 bg-white p-8 shadow-[0_8px_40px_rgba(139,26,26,0.08)]">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-gold)]" />
            <div className="absolute top-4 right-4 rotate-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg">
              Save ₹25,000+
            </div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)]/[0.06] text-2xl">✨</div>
              <div>
                <h3 className="text-lg font-bold text-[var(--color-text)]">Digital Invitation</h3>
                <p className="text-sm text-emerald-600">The smarter, greener choice</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {digitalFeatures.map((feat) => (
                <div key={feat} className="flex items-center gap-3 rounded-xl bg-emerald-50/50 px-4 py-2.5">
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 shadow-sm">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[var(--color-text)]">{feat}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] px-5 py-5 text-center text-white shadow-lg">
              <span className="text-sm opacity-80">Starting from</span>
              <div className="text-3xl font-bold">₹499</div>
            </div>
            <div className="mt-4">
              <Button href="#pricing" block>Get Started Now</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
