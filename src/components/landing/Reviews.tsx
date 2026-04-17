import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Priya & Saurabh',
    location: 'Wedding, Jaipur',
    rating: 5,
    text: 'Our wedding invitation was absolutely stunning! The Rajwada template looked so royal — every guest complimented it. Sharing via WhatsApp made everything so easy.',
    avatar: 'PS',
    color: '#8B1A1A',
  },
  {
    name: 'Anita Kapoor',
    location: 'Birthday, Mumbai',
    rating: 5,
    text: "Used it for my daughter's first birthday. The design was so cute and colorful! The RSVP feature helped us plan the catering perfectly. Saved us so much money and time.",
    avatar: 'AK',
    color: '#EC4899',
  },
  {
    name: 'Rahul Gupta',
    location: 'Anniversary, Delhi',
    rating: 5,
    text: "My parents' 50th anniversary invitation in Hindi was perfect. The music feature playing their favorite song made everyone emotional. Truly special experience.",
    avatar: 'RG',
    color: '#8B5CF6',
  },
  {
    name: 'Neha Mehta',
    location: 'Wedding Planner, Bangalore',
    rating: 5,
    text: 'As a wedding planner, I recommend Nimantran to all my clients. The quality is outstanding and the dashboard makes managing 500+ guests a breeze. Game changer!',
    avatar: 'NM',
    color: '#F59E0B',
  },
  {
    name: 'Lakshmi & Venkatesh',
    location: 'Wedding, Chennai',
    rating: 5,
    text: 'The Temple Bells template for our South Indian wedding was breathtaking. Having the invite in both Tamil and English was a huge plus for our family.',
    avatar: 'LV',
    color: '#065F46',
  },
  {
    name: 'Deepak Patel',
    location: 'Housewarming, Ahmedabad',
    rating: 5,
    text: 'Created a Griha Pravesh invitation in Gujarati and it was beautiful! The rangoli animation when opening the card was such a nice touch. Highly recommended!',
    avatar: 'DP',
    color: '#10B981',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-[var(--color-cream)] px-5 py-20 lg:py-28 overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Love from Families</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            What Our{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Families</span>{' '}
            Say
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            Join 10,000+ happy families across India
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="group card-soft relative overflow-hidden p-6">
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i < r.rating
                        ? 'fill-[var(--color-gold)] text-[var(--color-gold)]'
                        : 'text-gray-200'
                    }
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-text-light)]">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-black/[0.04] pt-4">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${r.color}, ${r.color}CC)` }}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--color-text)]">{r.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
