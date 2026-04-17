import { Sparkles } from 'lucide-react'

const sidebarItems = [
  { emoji: '📊', label: 'Overview', active: false },
  { emoji: '👥', label: 'Guests', active: true },
  { emoji: '📋', label: 'RSVP', active: false },
  { emoji: '🎨', label: 'Design', active: false },
  { emoji: '⚙️', label: 'Settings', active: false },
]

const guests = [
  { name: 'Rajesh Sharma', status: 'Confirmed', statusIcon: '✓', events: 'All Events' },
  { name: 'Priya Patel', status: 'Confirmed', statusIcon: '✓', events: 'Wedding + Reception' },
  { name: 'Amit Kumar', status: 'Pending', statusIcon: '⏳', events: '—' },
  { name: 'Fatima Khan', status: 'Confirmed', statusIcon: '✓', events: 'Reception Only' },
]

function StatusBadge({ status, icon }: { status: string; icon: string }) {
  const colors: Record<string, string> = {
    Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Pending: 'bg-amber-50 text-amber-700 border-amber-100',
    Declined: 'bg-red-50 text-red-600 border-red-100',
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${colors[status] ?? ''}`}>
      {icon} {status}
    </span>
  )
}

export default function DashboardPreview() {
  return (
    <section className="relative bg-[var(--color-cream)] px-5 py-20 lg:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-badge mb-4">Your Command Center</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Manage Everything,{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Effortlessly</span>
          </h2>
          <p className="mt-4 text-[var(--color-text-light)]">
            A private dashboard to track every RSVP, manage guests, and keep everything organized.
          </p>
        </div>

        {/* Browser mockup */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-black/[0.04] bg-gray-50/80 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="ml-4 flex-1 rounded-lg bg-white px-4 py-1.5 text-xs text-[var(--color-text-muted)] border border-black/[0.04]">
              dashboard.nimantran.in
            </div>
          </div>

          <div className="flex min-h-[420px]">
            {/* Sidebar */}
            <div className="hidden w-52 flex-shrink-0 border-r border-black/[0.04] bg-gray-50/50 p-4 md:block">
              <div className="mb-6 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                </div>
                <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-primary)]">Nimantran</span>
              </div>
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                      item.active
                        ? 'bg-[var(--color-primary)]/[0.08] font-semibold text-[var(--color-primary)]'
                        : 'text-[var(--color-text-light)] hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.emoji}</span>
                    {item.label}
                  </div>
                ))}
              </nav>
            </div>

            {/* Main content */}
            <div className="flex-1 p-5">
              {/* Stats */}
              <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Confirmed', value: '142', color: '#10B981' },
                  { label: 'Pending', value: '38', color: '#F59E0B' },
                  { label: 'Declined', value: '12', color: '#EF4444' },
                  { label: 'Total Guests', value: '192', color: 'var(--color-primary)' },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-black/[0.04] bg-white p-3.5 text-center shadow-sm">
                    <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-xs text-[var(--color-text-muted)] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border border-black/[0.04]">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/[0.04] bg-gray-50/80 text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                      <th className="px-4 py-3 font-semibold">Guest Name</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="hidden px-4 py-3 font-semibold sm:table-cell">Events</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guests.map((g) => (
                      <tr key={g.name} className="border-b border-black/[0.03] last:border-0 hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-[var(--color-text)]">{g.name}</td>
                        <td className="px-4 py-3"><StatusBadge status={g.status} icon={g.statusIcon} /></td>
                        <td className="hidden px-4 py-3 text-[var(--color-text-muted)] sm:table-cell">{g.events}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
