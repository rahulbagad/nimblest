'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import {
  Search,
  Download,
  ArrowLeft,
  Loader2,
  Users,
  UserCheck,
  UserX,
  Clock,
  UserPlus,
} from 'lucide-react'
import toast from 'react-hot-toast'

type GuestStatus = 'PENDING' | 'CONFIRMED' | 'DECLINED'

interface Guest {
  id: string
  name: string
  phone: string | null
  status: GuestStatus
  guestCount: number
  dietPref: string | null
  message: string | null
  events: string[]
  respondedAt: string | null
}

interface ApiResponse {
  success: boolean
  guests: Guest[]
}

export default function GuestsPage() {
  const router = useRouter()
  const params = useParams()
  const weddingId = params?.weddingId as string

  const [guests, setGuests] = useState<Guest[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<keyof Guest>('respondedAt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const fetchGuests = useCallback(async () => {
    if (!weddingId) return
    try {
      const res = await fetch(`/api/rsvp/${weddingId}`)
      const data: ApiResponse = await res.json()
      if (data.success) setGuests(data.guests)
      else toast.error('Failed to load guests')
    } catch {
      toast.error('Failed to load guests')
    } finally {
      setLoading(false)
    }
  }, [weddingId])

  useEffect(() => {
    fetchGuests()
  }, [fetchGuests])

  const filtered = guests.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      (g.phone && g.phone.includes(search))
  )

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]
    if (aVal == null && bVal == null) return 0
    if (aVal == null) return sortDir === 'asc' ? -1 : 1
    if (bVal == null) return sortDir === 'asc' ? 1 : -1
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true })
    return sortDir === 'asc' ? cmp : -cmp
  })

  const stats = {
    total: guests.length,
    confirmed: guests.filter((g) => g.status === 'CONFIRMED').length,
    pending: guests.filter((g) => g.status === 'PENDING').length,
    declined: guests.filter((g) => g.status === 'DECLINED').length,
    totalGuests: guests.reduce((s, g) => s + g.guestCount, 0),
  }

  const handleSort = (field: keyof Guest) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else setSortField(field)
  }

  const exportCsv = () => {
    const headers = ['Name', 'Phone', 'Status', 'Guests', 'Events', 'Message', 'Date']
    const rows = sorted.map((g) => [
      g.name,
      g.phone || '',
      g.status,
      g.guestCount,
      g.events.join('; '),
      (g.message || '').replace(/"/g, '""'),
      g.respondedAt ? new Date(g.respondedAt).toLocaleString() : '',
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `guests-${weddingId}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Exported to CSV')
  }

  const statusBadgeClass: Record<GuestStatus, string> = {
    CONFIRMED: 'bg-emerald-100 text-emerald-700',
    PENDING: 'bg-amber-100 text-amber-700',
    DECLINED: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to dashboard
          </button>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)]">
            Guest List
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            RSVP responses and guest details
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
          </div>
        ) : guests.length === 0 ? (
          <EmptyState weddingId={weddingId} />
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              <StatCard icon={Users} label="Total" value={stats.total} />
              <StatCard icon={UserCheck} label="Confirmed" value={stats.confirmed} color="emerald" />
              <StatCard icon={Clock} label="Pending" value={stats.pending} color="amber" />
              <StatCard icon={UserX} label="Declined" value={stats.declined} color="red" />
              <StatCard icon={UserPlus} label="Total Guests" value={stats.totalGuests} className="col-span-2 sm:col-span-1" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none"
                />
              </div>
              <button
                onClick={exportCsv}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <TH onClick={() => handleSort('name')} active={sortField === 'name'}>
                      Name
                    </TH>
                    <TH>Phone</TH>
                    <TH onClick={() => handleSort('status')} active={sortField === 'status'}>
                      Status
                    </TH>
                    <TH onClick={() => handleSort('guestCount')} active={sortField === 'guestCount'}>
                      Guests
                    </TH>
                    <TH>Events</TH>
                    <TH>Message</TH>
                    <TH onClick={() => handleSort('respondedAt')} active={sortField === 'respondedAt'}>
                      Date
                    </TH>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((guest) => (
                    <tr key={guest.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-[var(--color-text)]">{guest.name}</td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">{guest.phone || '—'}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusBadgeClass[guest.status]}`}
                        >
                          {guest.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">{guest.guestCount}</td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)] max-w-[150px] truncate">
                        {guest.events?.length ? guest.events.join(', ') : '—'}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)] max-w-[180px] truncate">
                        {guest.message || '—'}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {guest.respondedAt
                          ? new Date(guest.respondedAt).toLocaleDateString()
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  color = 'primary',
  className = '',
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
  color?: 'primary' | 'emerald' | 'amber' | 'red'
  className?: string
}) {
  const colors = {
    primary: 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]',
    emerald: 'bg-emerald-100 text-emerald-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
  }
  return (
    <div className={`rounded-xl border border-gray-200 bg-white p-4 ${className}`}>
      <div className={`inline-flex p-2 rounded-lg mb-2 ${colors[color]}`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-2xl font-bold text-[var(--color-text)]">{value}</p>
      <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
    </div>
  )
}

function TH({
  children,
  onClick,
  active,
}: {
  children: React.ReactNode
  onClick?: () => void
  active?: boolean
}) {
  return (
    <th className="px-4 py-3 text-left">
      {onClick ? (
        <button
          onClick={onClick}
          className={`font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] flex items-center gap-1 ${active ? 'text-[var(--color-primary)]' : ''}`}
        >
          {children}
        </button>
      ) : (
        <span className="font-medium text-[var(--color-text-muted)]">{children}</span>
      )}
    </th>
  )
}

function EmptyState({ weddingId }: { weddingId: string }) {
  const router = useRouter()
  return (
    <div className="text-center py-20">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-primary)]/10 mb-6">
        <Users className="w-10 h-10 text-[var(--color-primary)]" />
      </div>
      <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-text)] mb-2">
        No RSVPs yet
      </h2>
      <p className="text-[var(--color-text-muted)] mb-6 max-w-sm mx-auto">
        Publish your invitation to start receiving RSVP responses from your guests.
      </p>
      <button
        onClick={() => router.push(`/dashboard/${weddingId}/preview`)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]"
      >
        Preview & Publish
      </button>
    </div>
  )
}
