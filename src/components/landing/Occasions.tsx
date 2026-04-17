'use client'

const occasions = [
  { emoji: '💒', title: 'Wedding', description: 'Grand Shaadi invitations with Mehendi, Sangeet, Haldi & Reception cards', count: 80, color: '#8B1A1A' },
  { emoji: '🎈', title: 'Birthday', description: 'Fun & vibrant cards for kids, teens, and milestone birthdays', count: 45, color: '#EC4899' },
  { emoji: '💕', title: 'Anniversary', description: 'Silver, Golden & Diamond jubilee celebration invites', count: 30, color: '#8B5CF6' },
  { emoji: '💍', title: 'Engagement / Roka', description: 'Beautiful ring ceremony & Roka invitation designs', count: 25, color: '#F59E0B' },
  { emoji: '👶', title: 'Baby Shower / Godh Bharai', description: 'Adorable invites for welcoming the little one', count: 20, color: '#06B6D4' },
  { emoji: '🏠', title: 'Griha Pravesh', description: 'Housewarming ceremony invitations with puja details', count: 15, color: '#10B981' },
  { emoji: '✨', title: 'Mundan / Namkaran', description: 'First haircut & naming ceremony invites with traditional touch', count: 12, color: '#F97316' },
  { emoji: '🪔', title: 'Festival Greetings', description: 'Diwali, Holi, Eid, Christmas & more festive cards', count: 50, color: '#EF4444' },
]

export default function Occasions() {
  return (
    <section id="occasions" className="relative bg-white px-5 py-20 lg:py-28 overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Every Occasion</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            One Platform,{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Endless</span>{' '}
            Celebrations
          </h2>
          <p className="mt-4 text-[var(--color-text-light)] max-w-lg mx-auto">
            From traditional Indian ceremonies to modern milestones — we have the perfect template for every special moment.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o) => (
            <div key={o.title} className="group card-soft relative overflow-hidden p-6">
              <div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                style={{ backgroundColor: `${o.color}10` }}
              >
                {o.emoji}
              </div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-light)]">{o.description}</p>
              <span
                className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ backgroundColor: `${o.color}10`, color: o.color }}
              >
                {o.count}+ templates
              </span>
              <div
                className="absolute bottom-0 left-0 h-1 w-full scale-x-0 transition-transform duration-500 origin-left group-hover:scale-x-100"
                style={{ background: `linear-gradient(90deg, ${o.color}, ${o.color}80)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
