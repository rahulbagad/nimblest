'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Eye, UserCheck, Percent, Loader2, Link2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface AnalyticsEvent {
  id: string
  eventType: string
  referrer: string | null
  createdAt: string
}

interface ApiAnalyticsResponse {
  success: boolean
  totalViews: number
  uniqueReferrers: string[]
  events: AnalyticsEvent[]
}

interface Guest {
  id: string
  status: 'PENDING' | 'CONFIRMED' | 'DECLINED'
}

interface ApiGuestsResponse {
  success: boolean
  guests: Guest[]
}

export default function AnalyticsPage() {
  const router = useRouter()
  const params = useParams()
  const weddingId = params?.weddingId as string

  const [totalViews, setTotalViews] = useState(0)
  const [events, setEvents] = useState<AnalyticsEvent[]>([])
  const [referrers, setReferrers] = useState<string[]>([])
  const [rsvpCount, setRsvpCount] = useState(0)
  const [confirmedCount, setConfirmedCount] = useState(0)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    if (!weddingId) return
    try {
      const [analyticsRes, guestsRes] = await Promise.all([
        fetch(`/api/analytics/${weddingId}`),
        fetch(`/api/rsvp/${weddingId}`),
      ])
      const analyticsData: ApiAnalyticsResponse = await analyticsRes.json()
      const guestsData: ApiGuestsResponse = await guestsRes.json()

      if (analyticsData.success) {
        setTotalViews(analyticsData.totalViews)
        setEvents(analyticsData.events || [])
        setReferrers(analyticsData.uniqueReferrers || [])
      }
      if (guestsData.success) {
        setRsvpCount(guestsData.guests.length)
        setConfirmedCount(guestsData.guests.filter((g) => g.status === 'CONFIRMED').length)
      }
    } catch {
      toast.error('Failed to load analytics')
    } finally {
      setLoading(false)
    }
  }, [weddingId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const confirmationRate =
    rsvpCount > 0 ? Math.round((confirmedCount / rsvpCount) * 100) : 0

  const viewsByDay = events
    .filter((e) => e.eventType === 'page_view')
    .reduce<Record<string, number>>((acc, e) => {
      const d = new Date(e.createdAt).toLocaleDateString()
      acc[d] = (acc[d] || 0) + 1
      return acc
    }, {})

  const sortedDays = Object.keys(viewsByDay).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )
  const maxViews = Math.max(...Object.values(viewsByDay), 1)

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
            Analytics
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Track views and RSVP engagement
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard
                icon={Eye}
                label="Total Views"
                value={totalViews}
                color="primary"
              />
              <StatCard
                icon={UserCheck}
                label="RSVP Submissions"
                value={rsvpCount}
                color="emerald"
              />
              <StatCard
                icon={Percent}
                label="Confirmation Rate"
                value={`${confirmationRate}%`}
                color="amber"
              />
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-4">
                  Views Over Recent Days
                </h3>
                {sortedDays.length === 0 ? (
                  <p className="text-sm text-[var(--color-text-muted)] py-8 text-center">
                    No views recorded yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {sortedDays.slice(0, 14).map((day) => (
                      <div key={day} className="flex items-center gap-4">
                        <span className="text-sm text-[var(--color-text-muted)] w-28 flex-shrink-0">
                          {day}
                        </span>
                        <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] rounded-lg transition-all"
                            style={{
                              width: `${(viewsByDay[day] / maxViews) * 100}%`,
                              minWidth: viewsByDay[day] > 0 ? '24px' : '0',
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium text-[var(--color-text)] w-10 text-right">
                          {viewsByDay[day]}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
                  <Link2 className="w-4 h-4" />
                  Top Referrers
                </h3>
                {referrers.length === 0 ? (
                  <p className="text-sm text-[var(--color-text-muted)] py-4">
                    No referrer data yet
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {referrers.map((ref) => (
                      <li
                        key={ref}
                        className="text-sm text-[var(--color-text-muted)] truncate"
                        title={ref}
                      >
                        {ref || '(Direct)'}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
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
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number | string
  color?: 'primary' | 'emerald' | 'amber'
}) {
  const colors = {
    primary: 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]',
    emerald: 'bg-emerald-100 text-emerald-600',
    amber: 'bg-amber-100 text-amber-600',
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className={`inline-flex p-2 rounded-lg mb-2 ${colors[color]}`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-2xl font-bold text-[var(--color-text)]">{value}</p>
      <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
    </div>
  )
}
