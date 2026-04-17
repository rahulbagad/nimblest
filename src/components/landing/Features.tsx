import {
  Share2,
  ClipboardList,
  CalendarDays,
  Languages,
  Music,
  MapPin,
  Palette,
  Timer,
} from 'lucide-react'

const features = [
  {
    icon: Share2,
    title: 'WhatsApp Sharing',
    description: 'One-tap sharing via WhatsApp, SMS, Email & social media. Guests open it instantly — no app downloads needed.',
    color: '#25D366',
  },
  {
    icon: ClipboardList,
    title: 'RSVP & Guest List',
    description: 'Track confirmations in real-time. Manage dietary preferences, plus-ones, and export everything to Excel.',
    color: '#3B82F6',
  },
  {
    icon: CalendarDays,
    title: 'Multi-Event Support',
    description: 'One invitation for all functions — Mehendi, Sangeet, Haldi, Wedding & Reception with separate RSVP.',
    color: '#8B5CF6',
  },
  {
    icon: Languages,
    title: '15+ Indian Languages',
    description: 'Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi & many more.',
    color: '#F59E0B',
  },
  {
    icon: Music,
    title: 'Music & Animations',
    description: 'Add your favorite Bollywood track or devotional song. Beautiful opening animations for that wow factor.',
    color: '#EC4899',
  },
  {
    icon: MapPin,
    title: 'Google Maps & Location',
    description: 'Embedded venue maps with directions. Guests navigate to your venue effortlessly with one tap.',
    color: '#EF4444',
  },
  {
    icon: Palette,
    title: 'Fully Customizable',
    description: "Change colors, fonts, photos, text & layout. Your invitation, your way — we just give you the canvas.",
    color: '#8B1A1A',
  },
  {
    icon: Timer,
    title: 'Live Countdown Timer',
    description: 'Build excitement with a beautiful countdown to your big day, visible to every guest.',
    color: '#06B6D4',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative bg-white px-5 py-20 lg:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 -right-40 h-80 w-80 rounded-full bg-[var(--color-rose)]/[0.03] blur-3xl" />
        <div className="absolute bottom-20 -left-40 h-80 w-80 rounded-full bg-[var(--color-gold)]/[0.04] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Why Nimantran?</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Everything You Need,{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Nothing</span>{' '}
            You Don&apos;t
          </h2>
          <p className="mt-4 text-[var(--color-text-light)] max-w-lg mx-auto">
            More than just a pretty card — it&apos;s a complete digital invitation experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="group card-soft relative overflow-hidden p-6">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{ backgroundColor: `${f.color}12` }}
                >
                  <Icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="text-base font-bold text-[var(--color-text)]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-light)]">{f.description}</p>
                <div
                  className="absolute top-0 right-0 h-20 w-20 rounded-bl-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(135deg, transparent 40%, ${f.color}08)` }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
