'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { getTemplate } from '@/lib/templates'
import { formatDate } from '@/lib/utils'
import {
  Plus,
  Pencil,
  Eye,
  Share2,
  Trash2,
  Loader2,
  Sparkles,
  Calendar,
  Users,
  BarChart3,
  Heart,
} from 'lucide-react'
import toast from 'react-hot-toast'

interface WeddingEvent {
  id: string
  name: string
  eventDate: string
  eventTime: string
  venueName: string
  venueAddress: string
}

interface Wedding {
  id: string
  slug: string
  templateId: string
  brideName: string
  groomName: string
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  createdAt: string
  events: WeddingEvent[]
  _count: { guests: number }
}

type TabFilter = 'ALL' | 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

const tabs: { key: TabFilter; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'DRAFT', label: 'Drafts' },
  { key: 'PUBLISHED', label: 'Published' },
]

export default function DashboardPage() {
  const router = useRouter()
  const [weddings, setWeddings] = useState<Wedding[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabFilter>('ALL')

  const fetchWeddings = useCallback(async () => {
    try {
      const res = await fetch('/api/weddings')
      const data = await res.json()
      if (data.success) setWeddings(data.weddings)
    } catch {
      toast.error('Failed to load your invitations')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWeddings()
  }, [fetchWeddings])

  const filteredWeddings = activeTab === 'ALL'
    ? weddings
    : weddings.filter((w) => w.status === activeTab)

  function getCount(status: TabFilter) {
    if (status === 'ALL') return weddings.length
    return weddings.filter((w) => w.status === status).length
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this invitation?')) return

    setDeletingId(id)
    try {
      const res = await fetch(`/api/weddings/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        toast.success('Invitation deleted')
        setWeddings((prev) => prev.filter((w) => w.id !== id))
      } else {
        toast.error(data.message || 'Failed to delete')
      }
    } catch {
      toast.error('Failed to delete')
    } finally {
      setDeletingId(null)
    }
  }

  function handleShare(wedding: Wedding) {
    const url = `${window.location.origin}/${wedding.slug}`
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard!')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8">
      {/* Title */}
      <div className="flex items-center justify-between mb-5 md:mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-xl md:text-3xl font-bold text-[var(--color-text)]">
            My Invitations
          </h1>
          <p className="text-xs md:text-sm text-[var(--color-text-muted)] mt-1">
            {weddings.length} invitation{weddings.length !== 1 ? 's' : ''} created
          </p>
        </div>
        <button
          onClick={() => router.push('/dashboard/templates')}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary-light)] to-[var(--color-primary)] bg-[length:200%_auto] shadow-[0_4px_16px_rgba(139,26,26,0.25)] hover:bg-right hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(139,26,26,0.35)] transition-all duration-500 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create New
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 mb-5 md:mb-6 overflow-x-auto pb-1 -mx-1 px-1">
        {tabs.map((tab) => {
          const count = getCount(tab.key)
          const isActive = activeTab === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[var(--color-primary)] text-white shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:bg-black/[0.04]'
              }`}
            >
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-black/[0.05] text-[var(--color-text-muted)]'
              }`}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
        </div>
      ) : filteredWeddings.length === 0 ? (
        activeTab === 'ALL' && weddings.length === 0 ? (
          <EmptyState onCreateNew={() => router.push('/dashboard/templates')} />
        ) : (
          <div className="text-center py-16">
            <p className="text-[var(--color-text-muted)]">
              No {activeTab.toLowerCase()} invitations
            </p>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {filteredWeddings.map((wedding) => (
            <WeddingCard
              key={wedding.id}
              wedding={wedding}
              deleting={deletingId === wedding.id}
              onEdit={() => router.push(`/dashboard/${wedding.id}/edit`)}
              onPreview={() => router.push(`/dashboard/${wedding.id}/preview`)}
              onShare={() => handleShare(wedding)}
              onDelete={() => handleDelete(wedding.id)}
              onGuests={() => router.push(`/dashboard/${wedding.id}/guests`)}
              onAnalytics={() => router.push(`/dashboard/${wedding.id}/analytics`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState({ onCreateNew }: { onCreateNew: () => void }) {
  return (
    <div className="text-center py-24">
      <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-[var(--color-primary)]/[0.06] to-[var(--color-gold)]/[0.06] mb-6">
        <Heart className="w-10 h-10 text-[var(--color-primary)] animate-pulse-soft" />
        <span className="absolute -top-1 -right-1 text-lg animate-wiggle">✨</span>
      </div>
      <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] mb-2">
        No invitations yet
      </h2>
      <p className="text-[var(--color-text-muted)] mb-8 max-w-sm mx-auto leading-relaxed">
        Create your first beautiful digital invitation and share it with your loved ones.
      </p>
      <button
        onClick={onCreateNew}
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-[0_4px_16px_rgba(139,26,26,0.25)] hover:shadow-[0_6px_24px_rgba(139,26,26,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <Sparkles className="w-5 h-5" />
        Create Your First Invitation
      </button>
    </div>
  )
}

function WeddingCard({
  wedding,
  deleting,
  onEdit,
  onPreview,
  onShare,
  onDelete,
  onGuests,
  onAnalytics,
}: {
  wedding: Wedding
  deleting: boolean
  onEdit: () => void
  onPreview: () => void
  onShare: () => void
  onDelete: () => void
  onGuests: () => void
  onAnalytics: () => void
}) {
  const template = getTemplate(wedding.templateId)
  const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
    DRAFT: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
    PUBLISHED: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
    ARCHIVED: { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
  }
  const status = statusConfig[wedding.status] || statusConfig.DRAFT

  return (
    <div className="group card-soft overflow-hidden">
      {/* Gradient header */}
      <div
        className="h-36 flex items-center justify-center relative overflow-hidden"
        style={{
          background: template
            ? `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`
            : 'linear-gradient(135deg, #8B1A1A, #D4AF37)',
        }}
      >
        <div className="absolute inset-0 bg-black/[0.08]" />
        <span className="relative font-[family-name:var(--font-script)] text-2xl text-white drop-shadow-lg">
          {wedding.groomName} & {wedding.brideName}
        </span>

        {/* Status badge */}
        <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text} backdrop-blur-sm`}>
          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
          {wedding.status.charAt(0) + wedding.status.slice(1).toLowerCase()}
        </span>
      </div>

      <div className="p-4 md:p-5">
        <h3 className="font-[family-name:var(--font-heading)] font-bold text-sm md:text-base text-[var(--color-text)] mb-1">
          {wedding.groomName} weds {wedding.brideName}
        </h3>
        <p className="text-[11px] md:text-xs text-[var(--color-text-muted)] mb-1">
          Template: {template?.name || wedding.templateId}
        </p>
        <div className="flex items-center gap-1.5 text-[11px] md:text-xs text-[var(--color-text-muted)] mb-3 md:mb-4">
          <Calendar className="w-3 h-3 shrink-0" />
          {formatDate(wedding.createdAt)}
          <span className="mx-0.5 opacity-30">&middot;</span>
          <Users className="w-3 h-3 shrink-0" />
          {wedding._count.guests} guest{wedding._count.guests !== 1 ? 's' : ''}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
          <button
            onClick={onEdit}
            className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit
          </button>
          {[
            { icon: Eye, onClick: onPreview, title: 'Preview', hoverColor: 'hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/[0.04]' },
            ...(wedding.status === 'PUBLISHED'
              ? [{ icon: Share2, onClick: onShare, title: 'Share', hoverColor: 'hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50' }]
              : []),
            { icon: Users, onClick: onGuests, title: 'Guests', hoverColor: 'hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50' },
            { icon: BarChart3, onClick: onAnalytics, title: 'Analytics', hoverColor: 'hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50' },
            { icon: Trash2, onClick: onDelete, title: 'Delete', hoverColor: 'hover:border-red-300 hover:text-red-500 hover:bg-red-50', disabled: deleting },
          ].map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.title}
                onClick={action.onClick}
                disabled={'disabled' in action ? action.disabled : false}
                className={`p-2 md:p-2.5 rounded-xl border border-black/[0.06] text-[var(--color-text-muted)] transition-all disabled:opacity-50 cursor-pointer ${action.hoverColor}`}
                title={action.title}
              >
                {action.title === 'Delete' && deleting ? (
                  <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin" />
                ) : (
                  <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
