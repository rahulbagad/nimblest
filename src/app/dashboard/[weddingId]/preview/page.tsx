'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getTemplate } from '@/lib/templates'
import { ArrowLeft, MapPin, Calendar, Clock, Loader2, Copy, ExternalLink, Smartphone, Monitor } from 'lucide-react'
import toast from 'react-hot-toast'
import { PublishFlow } from '@/components/dashboard/PublishFlow'

type ViewMode = 'mobile' | 'desktop'

interface EventData {
  id: string
  name: string
  eventDate: string
  eventTime: string
  venueName: string
  venueAddress: string
  mapsLink: string | null
  description: string | null
  dressCode: string | null
}

interface PhotoData {
  id: string
  url: string
  caption: string | null
}

interface WeddingData {
  id: string
  slug: string
  templateId: string
  brideName: string
  groomName: string
  tagline: string | null
  couplePhotoUrl: string | null
  storyText: string | null
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  planType: 'BASIC' | 'PRO' | 'PREMIUM' | 'ROYAL'
  events: EventData[]
  photos: PhotoData[]
}

// ─── Shared invitation content ────────────────────────────────────────────────
function InvitationContent({
  wedding,
  primaryColor,
  secondaryColor,
  accentColor,
}: {
  wedding: WeddingData
  primaryColor: string
  secondaryColor: string
  accentColor: string
}) {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
            }}
          />
        </div>
        <div className="relative px-8 py-16 text-center">
          <p className="font-[family-name:var(--font-script)] text-xl mb-4" style={{ color: accentColor }}>
            {wedding.tagline || 'You are cordially invited'}
          </p>
          {wedding.couplePhotoUrl && (
            <div
              className="w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden border-4 shadow-xl"
              style={{ borderColor: `${accentColor}80` }}
            >
              <img src={wedding.couplePhotoUrl} alt="" className="w-full h-full object-cover" />
            </div>
          )}
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white mb-2">
            {wedding.groomName}
          </h1>
          <p className="font-[family-name:var(--font-script)] text-3xl my-3" style={{ color: accentColor }}>
            &
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white">
            {wedding.brideName}
          </h1>
          <div className="mt-6 w-16 h-px mx-auto" style={{ backgroundColor: accentColor }} />
        </div>
      </section>

      {/* Events */}
      {wedding.events.length > 0 && (
        <section className="bg-white px-6 py-10">
          <h2
            className="font-[family-name:var(--font-heading)] text-2xl font-bold text-center mb-8"
            style={{ color: primaryColor }}
          >
            Wedding Events
          </h2>
          <div className="space-y-6">
            {wedding.events.map((event) => (
              <div
                key={event.id}
                className="rounded-2xl p-6 text-center border"
                style={{ backgroundColor: `${accentColor}40`, borderColor: `${secondaryColor}30` }}
              >
                <h3
                  className="font-[family-name:var(--font-heading)] text-xl font-bold mb-3"
                  style={{ color: primaryColor }}
                >
                  {event.name}
                </h3>
                {event.description && (
                  <p className="text-sm text-[var(--color-text-light)] mb-4">{event.description}</p>
                )}
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--color-text-light)]">
                  {event.eventDate && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" style={{ color: secondaryColor }} />
                      {new Date(event.eventDate).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                  {event.eventTime && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" style={{ color: secondaryColor }} />
                      {event.eventTime}
                    </span>
                  )}
                </div>
                {(event.venueName || event.venueAddress) && (
                  <div className="mt-4 pt-4 border-t" style={{ borderColor: `${secondaryColor}20` }}>
                    <div className="flex items-start justify-center gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: secondaryColor }} />
                      <div className="text-sm">
                        {event.venueName && (
                          <p className="font-medium text-[var(--color-text)]">{event.venueName}</p>
                        )}
                        {event.venueAddress && (
                          <p className="text-[var(--color-text-light)]">{event.venueAddress}</p>
                        )}
                      </div>
                    </div>
                    {event.mapsLink && (
                      <a
                        href={event.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 text-sm font-medium hover:underline"
                        style={{ color: primaryColor }}
                      >
                        <MapPin className="w-3 h-3" />
                        Open in Maps
                      </a>
                    )}
                  </div>
                )}
                {event.dressCode && (
                  <p className="mt-3 text-xs font-medium" style={{ color: secondaryColor }}>
                    Dress Code: {event.dressCode}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Story */}
      {wedding.storyText && (
        <section className="px-6 py-10" style={{ backgroundColor: `${accentColor}60` }}>
          <h2
            className="font-[family-name:var(--font-heading)] text-2xl font-bold text-center mb-6"
            style={{ color: primaryColor }}
          >
            Our Story
          </h2>
          <div className="max-w-md mx-auto">
            <p className="text-[var(--color-text-light)] leading-relaxed text-center whitespace-pre-line">
              {wedding.storyText}
            </p>
          </div>
        </section>
      )}

      {/* Gallery */}
      {wedding.photos.length > 0 && (
        <section className="bg-white px-6 py-10">
          <h2
            className="font-[family-name:var(--font-heading)] text-2xl font-bold text-center mb-6"
            style={{ color: primaryColor }}
          >
            Our Moments
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {wedding.photos.map((photo, i) => (
              <div
                key={photo.id}
                className={`rounded-xl overflow-hidden ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'}`}
              >
                <img src={photo.url} alt={photo.caption || ''} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <section
        className="px-8 py-10 text-center"
        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
      >
        <p className="font-[family-name:var(--font-script)] text-2xl text-white mb-2">
          We can&apos;t wait to celebrate with you!
        </p>
        <p className="text-white/70 text-sm">
          {wedding.groomName} &amp; {wedding.brideName}
        </p>
        <div className="mt-6 pt-6 border-t border-white/20">
          <p className="text-white/50 text-xs">Made with love on Nimantran</p>
        </div>
      </section>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PreviewPage() {
  const params = useParams()
  const router = useRouter()
  const weddingId = params.weddingId as string

  const [wedding, setWedding] = useState<WeddingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<ViewMode>('mobile')

  const fetchWedding = useCallback(async () => {
    try {
      const res = await fetch(`/api/weddings/${weddingId}`)
      const data = await res.json()
      if (data.success) {
        setWedding(data.wedding)
      } else {
        toast.error('Wedding not found')
        router.push('/dashboard')
      }
    } catch {
      toast.error('Failed to load preview')
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }, [weddingId, router])

  useEffect(() => {
    fetchWedding()
  }, [fetchWedding])

  const handlePublishSuccess = useCallback(() => {
    setWedding((prev) => (prev ? { ...prev, status: 'PUBLISHED' as const } : prev))
  }, [])

  const handleCopyPreviewLink = useCallback(() => {
    const previewUrl = `${window.location.origin}/dashboard/${weddingId}/preview`
    navigator.clipboard.writeText(previewUrl)
    toast.success('Preview link copied!')
  }, [weddingId])

  if (loading || !wedding) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
      </div>
    )
  }

  const template = getTemplate(wedding.templateId)
  const primaryColor = template?.colors[0] || '#8B1A1A'
  const secondaryColor = template?.colors[1] || '#D4AF37'
  const accentColor = template?.colors[2] || '#FFF8DC'

  const contentProps = { wedding, primaryColor, secondaryColor, accentColor }

  return (
    <div className="min-h-screen bg-[#f0f0f0]">

      {/* ── Top bar — sits below the dashboard header (top-16 = 64px) ── */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-b border-gray-200/60 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-3 flex-wrap">
          <button
            onClick={() => router.push(`/dashboard/${wedding.id}/edit`)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Editor</span>
          </button>

          <div className="flex-1" />

          {/* View toggle */}
          <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('mobile')}
              title="Mobile view"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-white text-[var(--color-primary)] shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
            <button
              onClick={() => setViewMode('desktop')}
              title="Desktop view"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-white text-[var(--color-primary)] shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
          </div>

          <button
            onClick={handleCopyPreviewLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer"
            title="Copy preview link"
          >
            <Copy className="w-4 h-4" />
            <span className="hidden sm:inline">Copy Link</span>
          </button>
          <button
            onClick={() => window.open(`/dashboard/${wedding.id}/preview`, '_blank')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer"
            title="Open in new tab"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
          <PublishFlow
            wedding={{
              id: wedding.id,
              slug: wedding.slug,
              status: wedding.status,
              planType: wedding.planType ?? 'BASIC',
              brideName: wedding.brideName,
              groomName: wedding.groomName,
            }}
            onPublishSuccess={handlePublishSuccess}
            compact
          />
        </div>
      </div>

      {/* ── Preview area — pt-28 accounts for dashboard header (64px) + preview bar (~56px) ── */}
      <div className="pt-28 pb-16 px-4 flex justify-center items-start min-h-screen">

        {/* Mobile phone frame */}
        {viewMode === 'mobile' && (
          <div className="flex flex-col items-center">
            {/* Outer shell */}
            <div
              className="relative"
              style={{
                width: 390,
                borderRadius: 52,
                background: 'linear-gradient(160deg, #2a2d3a 0%, #1a1c26 60%, #12141c 100%)',
                padding: '14px 10px 20px',
                boxShadow:
                  '0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(0,0,0,0.9), 0 50px 120px rgba(0,0,0,0.55), 0 20px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Left — silent switch */}
              <div
                className="absolute rounded-l-full"
                style={{ left: -4, top: 108, width: 4, height: 32, background: '#2a2d3a' }}
              />
              {/* Left — volume up */}
              <div
                className="absolute rounded-l-full"
                style={{ left: -4, top: 160, width: 4, height: 56, background: '#2a2d3a' }}
              />
              {/* Left — volume down */}
              <div
                className="absolute rounded-l-full"
                style={{ left: -4, top: 228, width: 4, height: 56, background: '#2a2d3a' }}
              />
              {/* Right — power */}
              <div
                className="absolute rounded-r-full"
                style={{ right: -4, top: 180, width: 4, height: 72, background: '#2a2d3a' }}
              />

              {/* Screen bezel */}
              <div
                style={{
                  borderRadius: 42,
                  overflow: 'hidden',
                  background: '#000',
                  padding: 2,
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)',
                }}
              >
                {/* Screen */}
                <div style={{ borderRadius: 40, overflow: 'hidden', position: 'relative', height: 780 }}>
                  {/* Dynamic Island */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 110,
                      height: 30,
                      background: '#000',
                      borderRadius: 20,
                      zIndex: 10,
                    }}
                  />
                  {/* Scrollable content */}
                  <div className="h-full overflow-y-auto bg-white" style={{ scrollbarWidth: 'none' }}>
                    <InvitationContent {...contentProps} />
                  </div>
                </div>
              </div>

              {/* Home indicator */}
              <div
                className="mx-auto mt-3 rounded-full"
                style={{ width: 120, height: 4, background: 'rgba(255,255,255,0.2)' }}
              />
            </div>
            <p className="mt-4 text-xs text-gray-400 tracking-wide">390 × 780 · Mobile</p>
          </div>
        )}

        {/* Desktop browser frame */}
        {viewMode === 'desktop' && (
          <div className="w-full max-w-5xl">
            {/* Browser chrome */}
            <div className="bg-[#e4e4e4] rounded-t-xl px-4 pt-3 pb-2.5 flex items-center gap-3 border border-gray-300 border-b-0 shadow-sm">
              <div className="flex gap-1.5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200 truncate">
                nimantran.app/{wedding.slug}
              </div>
            </div>
            {/* Viewport */}
            <div
              className="bg-white border border-gray-300 border-t-0 rounded-b-xl overflow-hidden shadow-2xl"
              style={{ height: 680 }}
            >
              <div className="h-full overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
                <div className="max-w-2xl mx-auto">
                  <InvitationContent {...contentProps} />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-gray-400">1280px · Desktop</p>
          </div>
        )}
      </div>
    </div>
  )
}
