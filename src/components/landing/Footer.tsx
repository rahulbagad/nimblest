import Link from 'next/link'
import { Sparkles } from 'lucide-react'

const templateLinks = [
  { label: 'Wedding Invitations', href: '#' },
  { label: 'Birthday Invitations', href: '#' },
  { label: 'Anniversary Cards', href: '#' },
  { label: 'Engagement / Roka', href: '#' },
  { label: 'Baby Shower', href: '#' },
  { label: 'Griha Pravesh', href: '#' },
]

const companyLinks = [
  { label: 'About Us', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Refund Policy', href: '#' },
]

const supportLinks = [
  { label: 'Help Center', href: '#' },
  { label: 'Contact Us', href: '#' },
  { label: 'WhatsApp Support', href: '#' },
  { label: 'Feature Requests', href: '#' },
  { label: 'Report a Bug', href: '#' },
]

const socials = [
  { label: 'Instagram', icon: '📷', href: '#' },
  { label: 'YouTube', icon: '▶️', href: '#' },
  { label: 'Twitter / X', icon: '🐦', href: '#' },
  { label: 'Facebook', icon: '👤', href: '#' },
]

const paymentMethods = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'Net Banking']

export default function Footer() {
  return (
    <footer className="border-t border-black/[0.04] bg-white px-5 pt-16 pb-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 no-underline group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-md">
                <Sparkles className="h-4.5 w-4.5 text-[var(--color-gold)]" />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-primary)]">
                Nimantran
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-text-light)]">
              India&apos;s most loved digital invitation platform. Create beautiful invitations for
              weddings, birthdays, and every celebration &mdash; share via WhatsApp in seconds.
            </p>

            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.04] bg-[var(--color-cream)]/60 text-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--color-primary)]/10"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--color-text)]">
              Templates
            </h4>
            <ul className="space-y-2.5">
              {templateLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-[var(--color-text-light)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--color-text)]">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-[var(--color-text-light)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--color-text)]">
              Support
            </h4>
            <ul className="space-y-2.5">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-[var(--color-text-light)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.04] pt-8 sm:flex-row">
          <p className="text-sm text-[var(--color-text-muted)]">
            &copy; {new Date().getFullYear()} Nimantran. Made with ❤️ in India.
          </p>
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-[var(--color-text-muted)]">We accept:</span>
            {paymentMethods.map((m) => (
              <span
                key={m}
                className="rounded-lg border border-black/[0.04] bg-[var(--color-cream)]/60 px-2.5 py-1 text-xs font-medium text-[var(--color-text-muted)]"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
