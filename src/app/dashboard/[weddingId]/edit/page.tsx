'use client'

import { useState, useEffect, useCallback, useRef, ChangeEvent } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { templates, getTemplate } from '@/lib/templates'
import {
  Loader2,
  Save,
  Eye,
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  GripVertical,
  ChevronRight,
  PanelLeftOpen,
  Globe,
  Users,
  CalendarDays,
  MapPin,
  Image as ImageIcon,
  BookOpen,
  Settings,
  Check,
  X,
  Send,
  Heart,
  Music,
  Lock,
  MessageCircle,
  Sparkles,
  Camera,
  Smartphone,
  Monitor,
} from 'lucide-react'
import toast from 'react-hot-toast'

interface EventData {
  id: string
  name: string
  eventDate: string
  eventTime: string
  venueName: string
  venueAddress: string
  mapsLink: string
  description: string
  dressCode: string
}

interface TemplateExtraData {
  groomFather?: string
  groomMother?: string
  brideFather?: string
  brideMother?: string
  weddingDate?: string
  weddingHashtag?: string
  howWeMet?: string
  theProposal?: string
  rsvpEnabled?: boolean
  musicEnabled?: boolean
  passwordProtected?: boolean
  invitePassword?: string
  messageToGuests?: string
  groomPhone?: string
  bridePhone?: string
  groomEmail?: string
  brideEmail?: string
  groomInstagram?: string
  brideInstagram?: string
  primaryColor?: string
  fontStyle?: string
}

interface WeddingData {
  id: string
  slug: string
  templateId: string
  brideName: string
  groomName: string
  tagline: string
  couplePhotoUrl: string | null
  storyText: string | null
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  events: EventData[]
  photos: { id: string; url: string; caption: string; sortOrder: number }[]
  extra: TemplateExtraData
}

type SidebarTab = 'couple' | 'events' | 'venue' | 'photos' | 'story' | 'settings'

const SIDEBAR_TABS: { id: SidebarTab; label: string; icon: typeof Users }[] = [
  { id: 'couple', label: 'Couple', icon: Users },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'venue', label: 'Venue', icon: MapPin },
  { id: 'photos', label: 'Photos', icon: ImageIcon },
  { id: 'story', label: 'Story', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
]

function createEmptyEvent(): EventData {
  return {
    id: `temp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: '',
    eventDate: '',
    eventTime: '',
    venueName: '',
    venueAddress: '',
    mapsLink: '',
    description: '',
    dressCode: '',
  }
}

export default function EditPage() {
  const params = useParams()
  const router = useRouter()
  const weddingId = params.weddingId as string

  const [wedding, setWedding] = useState<WeddingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const [publishing, setPublishing] = useState(false)
  const [activeTab, setActiveTab] = useState<SidebarTab>('couple')
  const [uploading, setUploading] = useState(false)
  const [uploadingPhotos, setUploadingPhotos] = useState(false)

  const [drawerOpen, setDrawerOpen] = useState(true)
  const [expandedSection, setExpandedSection] = useState<SidebarTab | null>(null)
  const [showPublishFlow, setShowPublishFlow] = useState(false)
  const [previewViewMode, setPreviewViewMode] = useState<'mobile' | 'desktop'>('mobile')

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latestWedding = useRef<WeddingData | null>(null)

  useEffect(() => {
    latestWedding.current = wedding
  }, [wedding])

  const fetchWedding = useCallback(async () => {
    try {
      const res = await fetch(`/api/weddings/${weddingId}`)
      const data = await res.json()
      if (!data.success) {
        toast.error(data.message || 'Failed to load wedding')
        router.push('/dashboard')
        return
      }
      const w = data.wedding
      let extraData: TemplateExtraData = {}
      try { extraData = w.templateData ? JSON.parse(w.templateData) : {} } catch { /* ignore */ }
      setWedding({
        id: w.id,
        slug: w.slug,
        templateId: w.templateId,
        brideName: w.brideName,
        groomName: w.groomName,
        tagline: w.tagline || '',
        couplePhotoUrl: w.couplePhotoUrl,
        storyText: w.storyText || '',
        status: w.status,
        events: (w.events || []).map((e: Record<string, unknown>) => ({
          id: e.id as string,
          name: e.name as string,
          eventDate: e.eventDate ? (e.eventDate as string).split('T')[0] : '',
          eventTime: (e.eventTime as string) || '',
          venueName: (e.venueName as string) || '',
          venueAddress: (e.venueAddress as string) || '',
          mapsLink: (e.mapsLink as string) || '',
          description: (e.description as string) || '',
          dressCode: (e.dressCode as string) || '',
        })),
        photos: w.photos || [],
        extra: extraData,
      })
    } catch {
      toast.error('Failed to load wedding data')
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }, [weddingId, router])

  useEffect(() => {
    fetchWedding()
  }, [fetchWedding])

  const saveWedding = useCallback(async (data: WeddingData) => {
    setSaveStatus('saving')
    try {
      const payload = {
        brideName: data.brideName,
        groomName: data.groomName,
        tagline: data.tagline || null,
        couplePhotoUrl: data.couplePhotoUrl,
        storyText: data.storyText || null,
        templateId: data.templateId,
        slug: data.slug,
        templateData: JSON.stringify(data.extra || {}),
        events: data.events
          .filter((e) => e.name && e.eventDate)
          .map((e) => ({
            name: e.name,
            eventDate: e.eventDate,
            eventTime: e.eventTime,
            venueName: e.venueName,
            venueAddress: e.venueAddress,
            mapsLink: e.mapsLink || null,
            description: e.description || null,
            dressCode: e.dressCode || null,
          })),
      }
      const res = await fetch(`/api/weddings/${data.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()
      if (result.success) {
        setSaveStatus('saved')
      } else {
        toast.error(result.message || 'Save failed')
        setSaveStatus('unsaved')
      }
    } catch {
      toast.error('Failed to save changes')
      setSaveStatus('unsaved')
    }
  }, [])

  function debouncedSave(updatedWedding: WeddingData) {
    setSaveStatus('unsaved')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveWedding(updatedWedding)
    }, 1200)
  }

  function updateField<K extends keyof WeddingData>(field: K, value: WeddingData[K]) {
    setWedding((prev) => {
      if (!prev) return prev
      const updated = { ...prev, [field]: value }
      debouncedSave(updated)
      return updated
    })
  }

  function updateExtra<K extends keyof TemplateExtraData>(field: K, value: TemplateExtraData[K]) {
    setWedding((prev) => {
      if (!prev) return prev
      const updated = { ...prev, extra: { ...prev.extra, [field]: value } }
      debouncedSave(updated)
      return updated
    })
  }

  function updateEvent(index: number, field: keyof EventData, value: string) {
    setWedding((prev) => {
      if (!prev) return prev
      const events = [...prev.events]
      events[index] = { ...events[index], [field]: value }
      const updated = { ...prev, events }
      debouncedSave(updated)
      return updated
    })
  }

  function addEvent() {
    setWedding((prev) => {
      if (!prev) return prev
      const updated = { ...prev, events: [...prev.events, createEmptyEvent()] }
      debouncedSave(updated)
      return updated
    })
  }

  function removeEvent(index: number) {
    setWedding((prev) => {
      if (!prev) return prev
      const events = prev.events.filter((_, i) => i !== index)
      const updated = { ...prev, events }
      debouncedSave(updated)
      return updated
    })
  }

  function moveEvent(from: number, to: number) {
    setWedding((prev) => {
      if (!prev) return prev
      const events = [...prev.events]
      const [removed] = events.splice(from, 1)
      events.splice(to, 0, removed)
      const updated = { ...prev, events }
      debouncedSave(updated)
      return updated
    })
  }

  async function handleUploadPhoto(e: ChangeEvent<HTMLInputElement>, type: 'couple' | 'gallery') {
    const file = e.target.files?.[0]
    if (!file) return

    const setter = type === 'couple' ? setUploading : setUploadingPhotos
    setter(true)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()

      if (!data.success) {
        toast.error(data.message || 'Upload failed')
        return
      }

      if (type === 'couple') {
        updateField('couplePhotoUrl', data.url)
        toast.success('Photo uploaded!')
      } else {
        setWedding((prev) => {
          if (!prev) return prev
          const photo = { id: `temp-${Date.now()}`, url: data.url, caption: '', sortOrder: prev.photos.length }
          const updated = { ...prev, photos: [...prev.photos, photo] }
          debouncedSave(updated)
          return updated
        })
        toast.success('Photo added to gallery!')
      }
    } catch {
      toast.error('Upload failed')
    } finally {
      setter(false)
      e.target.value = ''
    }
  }

  function removePhoto(index: number) {
    setWedding((prev) => {
      if (!prev) return prev
      const photos = prev.photos.filter((_, i) => i !== index)
      const updated = { ...prev, photos }
      debouncedSave(updated)
      return updated
    })
  }

  function handlePublish() {
    if (!wedding) return
    setShowPublishFlow(true)
  }

  async function doPublish() {
    if (!wedding) return
    setPublishing(true)
    try {
      const res = await fetch(`/api/weddings/${wedding.id}/publish`, { method: 'POST' })
      const data = await res.json()
      if (data.success) {
        setWedding((prev) => prev ? { ...prev, status: 'PUBLISHED' } : prev)
        return true
      } else {
        toast.error(data.message || 'Publish failed')
        return false
      }
    } catch {
      toast.error('Publish failed')
      return false
    } finally {
      setPublishing(false)
    }
  }

  if (loading || !wedding) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
      </div>
    )
  }

  const previewUrl = `/dashboard/${wedding.id}/preview`
  const templateName = getTemplate(wedding.templateId)?.name || 'Template'

  const MOBILE_SECTIONS: { id: SidebarTab; label: string; subtitle: string; emoji: string; icon: typeof Users }[] = [
    { id: 'couple', label: 'Couple Details', subtitle: `${wedding.groomName} & ${wedding.brideName}`, emoji: '💑', icon: Users },
    { id: 'story', label: 'Our Story', subtitle: wedding.storyText ? 'Story added' : 'How you met', emoji: '📖', icon: BookOpen },
    { id: 'events', label: 'Events', subtitle: `${wedding.events.length} event${wedding.events.length !== 1 ? 's' : ''} · Tap to edit`, emoji: '📅', icon: CalendarDays },
    { id: 'photos', label: 'Photo Gallery', subtitle: `${wedding.photos.length} photo${wedding.photos.length !== 1 ? 's' : ''}`, emoji: '🖼️', icon: ImageIcon },
    { id: 'venue', label: 'Venue Details', subtitle: wedding.events[0]?.venueName || 'Add venue info', emoji: '📍', icon: MapPin },
    { id: 'settings', label: 'Settings', subtitle: 'Template, URL, domain', emoji: '⚙️', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* ============ PUBLISH FLOW OVERLAY ============ */}
      {showPublishFlow && wedding && (
        <PublishFlowOverlay
          wedding={wedding}
          publishing={publishing}
          onPublish={doPublish}
          onClose={() => setShowPublishFlow(false)}
          onOpenDashboard={() => router.push('/dashboard')}
        />
      )}

      {/* ============ MOBILE LAYOUT ============ */}
      <div className="lg:hidden fixed inset-0 flex flex-col z-[110]" style={{ height: '100dvh' }}>

        {/* Mobile Header */}
        <header className="shrink-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200/60 px-2 py-2 safe-area-top">
          <div className="flex items-center gap-1">
            <button
              onClick={() => router.push('/dashboard')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-[var(--color-text)]" />
            </button>
            <h1 className="flex-1 text-center font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-text)] truncate">
              {templateName}
            </h1>
            <button
              onClick={() => {
                if (saveStatus === 'unsaved' && wedding) saveWedding(wedding)
              }}
              className="px-2.5 py-1.5 text-sm font-semibold text-[var(--color-primary)] cursor-pointer active:scale-95 shrink-0"
            >
              {saveStatus === 'saving' ? 'Saving...' : 'Save'}
            </button>
          </div>
        </header>

        {/* Fullscreen Live Preview */}
        <div className="flex-1 min-h-0 relative overflow-hidden">
          <MobileTemplatePreview wedding={wedding} />
        </div>

        {/* Bottom CTA (only when drawer is closed) */}
        {!drawerOpen && (
          <div className="shrink-0 bg-white/95 backdrop-blur-lg border-t border-gray-200/60 px-3 py-2 safe-area-bottom">
            <button
              onClick={handlePublish}
              disabled={publishing}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold text-white bg-[var(--color-primary)] hover:opacity-90 transition-all disabled:opacity-50 cursor-pointer active:scale-[0.98] shadow-lg shadow-[var(--color-primary)]/20"
            >
              {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Publish & Go Live
            </button>
          </div>
        )}

        {/* Floating Edit Button (visible when drawer is closed) */}
        {!drawerOpen && (
          <button
            onClick={() => setDrawerOpen(true)}
            className="fixed left-3 top-1/2 -translate-y-1/2 z-[55] flex items-center gap-1.5 pl-3 pr-3.5 py-3 bg-white shadow-xl border border-gray-200/80 rounded-2xl cursor-pointer hover:shadow-2xl active:scale-95 transition-all"
          >
            <PanelLeftOpen className="w-5 h-5 text-[var(--color-primary)]" />
            <span className="text-xs font-bold text-[var(--color-primary)]">Edit</span>
          </button>
        )}

        {/* Backdrop (when drawer is open) */}
        <div
          className={`fixed inset-0 z-[60] bg-black/40 transition-opacity duration-300 ${
            drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setDrawerOpen(false)}
        />

        {/* Left Drawer */}
        <div
          className={`fixed top-0 left-0 z-[70] flex flex-col bg-white shadow-2xl transition-transform duration-300 ease-out rounded-r-2xl overflow-hidden ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ width: 'min(82vw, 360px)', height: '100dvh' }}
        >
          {/* Drawer Header */}
          <div className="shrink-0 flex items-center gap-2 px-3 py-3 border-b border-gray-100 safe-area-top">
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer active:scale-95"
            >
              <X className="w-4 h-4 text-[var(--color-text-muted)]" />
            </button>
            <h2 className="flex-1 text-[13px] font-bold text-[var(--color-text)] truncate">
              Edit Invitation
            </h2>
            <SaveStatusBadge status={saveStatus} />
          </div>

          {/* Drawer Body — Accordion */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            {/* Invite URL */}
            <div className="px-4 pt-3 pb-2">
              <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 px-3 py-2">
                <span className="text-xs text-gray-400 mr-0.5">nimantran.com/</span>
                <span className="text-xs font-medium text-[var(--color-text)] truncate">{wedding.slug}</span>
              </div>
            </div>

            {/* Accordion sections */}
            <div className="px-2 pb-4 space-y-1">
              {MOBILE_SECTIONS.map((section) => {
                const isOpen = expandedSection === section.id
                return (
                  <div key={section.id} className="rounded-xl overflow-hidden border border-gray-100">
                    {/* Section header row */}
                    <button
                      onClick={() => setExpandedSection(isOpen ? null : section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-3 transition-all cursor-pointer active:bg-gray-50 ${
                        isOpen ? 'bg-[var(--color-primary)]/[0.04]' : 'bg-white hover:bg-gray-50'
                      }`}
                    >
                      <span className={`w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-colors ${
                        isOpen ? 'bg-[var(--color-primary)] ' : 'bg-[var(--color-primary)]/10'
                      }`}>
                        <section.icon className={`w-4 h-4 ${isOpen ? 'text-white' : 'text-[var(--color-primary)]'}`} />
                      </span>
                      <div className="flex-1 min-w-0 text-left">
                        <p className={`text-[13px] font-semibold ${isOpen ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>
                          {section.label}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{section.subtitle}</p>
                      </div>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-90 text-[var(--color-primary)]' : 'text-gray-300'
                      }`} />
                    </button>

                    {/* Expanded form */}
                    {isOpen && (
                      <div className="px-3 pb-4 pt-2 border-t border-gray-100 bg-gray-50/50 space-y-4">
                        {section.id === 'couple' && (
                          <CoupleSection
                            wedding={wedding}
                            onUpdate={updateField}
                            onUpdateExtra={updateExtra}
                            uploading={uploading}
                            onUpload={(e) => handleUploadPhoto(e, 'couple')}
                          />
                        )}
                        {section.id === 'events' && (
                          <EventsSection
                            events={wedding.events}
                            onUpdate={updateEvent}
                            onAdd={addEvent}
                            onRemove={removeEvent}
                            onMove={moveEvent}
                          />
                        )}
                        {section.id === 'venue' && (
                          <VenueSection events={wedding.events} onUpdate={updateEvent} />
                        )}
                        {section.id === 'photos' && (
                          <PhotosSection
                            photos={wedding.photos}
                            uploading={uploadingPhotos}
                            onUpload={(e) => handleUploadPhoto(e, 'gallery')}
                            onRemove={removePhoto}
                          />
                        )}
                        {section.id === 'story' && (
                          <StorySection wedding={wedding} onUpdate={updateField} onUpdateExtra={updateExtra} />
                        )}
                        {section.id === 'settings' && (
                          <SettingsSection wedding={wedding} onUpdate={updateField} onUpdateExtra={updateExtra} />
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="shrink-0 border-t border-gray-100 p-3 safe-area-bottom">
            <button
              onClick={() => { setDrawerOpen(false); handlePublish() }}
              disabled={publishing}
              className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl text-[13px] font-bold text-white bg-[var(--color-primary)] disabled:opacity-50 cursor-pointer active:scale-[0.98] transition-transform"
            >
              {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Publish & Go Live
            </button>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP LAYOUT ============ */}
      {/* height = viewport minus the 64px dashboard top bar */}
      <div className="hidden lg:flex lg:flex-col overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>

        <div className="flex-1 min-h-0 flex flex-row overflow-hidden">
          {/* Desktop Sidebar — only the form area scrolls */}
          <aside className="w-[420px] xl:w-[480px] bg-white border-r border-gray-200 flex flex-col overflow-hidden shrink-0">

            {/* Title row */}
            <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
              <div className="min-w-0 flex-1">
                <h1 className="font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-text)] truncate">
                  {wedding.groomName} & {wedding.brideName}
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{templateName}</p>
                  <span className="text-[var(--color-text-muted)]">·</span>
                  <SaveStatusBadge status={saveStatus} />
                  <span className="text-[var(--color-text-muted)]">·</span>
                  <span className={`text-[10px] font-semibold ${
                    wedding.status === 'PUBLISHED' ? 'text-emerald-600' : 'text-amber-600'
                  }`}>
                    {wedding.status === 'PUBLISHED' ? 'Live' : 'Draft'}
                  </span>
                </div>
              </div>

            </div>

            <div className="shrink-0 border-b border-gray-200">
              <div className="flex gap-0 overflow-x-auto">
                {SIDEBAR_TABS.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex flex-col items-center gap-1 py-3 px-2 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'border-[var(--color-primary)] text-[var(--color-primary)]'
                          : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-light)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {activeTab === 'couple' && (
                <CoupleSection
                  wedding={wedding}
                  onUpdate={updateField}
                  onUpdateExtra={updateExtra}
                  uploading={uploading}
                  onUpload={(e) => handleUploadPhoto(e, 'couple')}
                />
              )}
              {activeTab === 'events' && (
                <EventsSection
                  events={wedding.events}
                  onUpdate={updateEvent}
                  onAdd={addEvent}
                  onRemove={removeEvent}
                  onMove={moveEvent}
                />
              )}
              {activeTab === 'venue' && (
                <VenueSection events={wedding.events} onUpdate={updateEvent} />
              )}
              {activeTab === 'photos' && (
                <PhotosSection
                  photos={wedding.photos}
                  uploading={uploadingPhotos}
                  onUpload={(e) => handleUploadPhoto(e, 'gallery')}
                  onRemove={removePhoto}
                />
              )}
              {activeTab === 'story' && (
                <StorySection wedding={wedding} onUpdate={updateField} onUpdateExtra={updateExtra} />
              )}
              {activeTab === 'settings' && (
                <SettingsSection wedding={wedding} onUpdate={updateField} onUpdateExtra={updateExtra} />
              )}
            </div>
          </aside>

          {/* Desktop Live Template Preview */}
          <main className="flex-1 min-w-0 min-h-0 bg-gray-100 flex flex-col overflow-hidden">

            {/* Sticky canvas toolbar */}
            <div className="shrink-0 flex items-center justify-between px-3 py-2 bg-gray-100/80 backdrop-blur-sm border-b border-black/[0.05]">
              {/* Mobile / Desktop toggle */}
              <div className="flex items-center gap-0.5 bg-white/90 rounded-xl p-0.5 shadow-sm border border-black/[0.06]">
                <button
                  onClick={() => setPreviewViewMode('mobile')}
                  title="Mobile view"
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all cursor-pointer ${
                    previewViewMode === 'mobile'
                      ? 'bg-white text-[var(--color-primary)] shadow-sm'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewViewMode('desktop')}
                  title="Desktop view"
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all cursor-pointer ${
                    previewViewMode === 'desktop'
                      ? 'bg-white text-[var(--color-primary)] shadow-sm'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
              </div>

              {/* Preview + Publish */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.open(previewUrl, '_blank')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/90 border border-black/[0.08] text-gray-500 hover:text-gray-700 transition-all cursor-pointer shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
                <button
                  onClick={handlePublish}
                  disabled={publishing}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-px transition-all disabled:opacity-50 cursor-pointer shadow-md"
                >
                  {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
                  Publish
                </button>
              </div>
            </div>

            <LiveTemplatePreview
              wedding={wedding}
              saveStatus={saveStatus}
              onPublish={handlePublish}
              publishing={publishing}
              viewMode={previewViewMode}
              onViewModeChange={setPreviewViewMode}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

function SaveStatusBadge({ status }: { status: 'saved' | 'saving' | 'unsaved' }) {
  if (status === 'saving') {
    return (
      <span className="flex items-center gap-1 text-blue-600">
        <Loader2 className="w-3 h-3 animate-spin" /> Saving...
      </span>
    )
  }
  if (status === 'saved') {
    return (
      <span className="flex items-center gap-1 text-emerald-600">
        <Check className="w-3 h-3" /> Saved
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-amber-600">
      <Save className="w-3 h-3" /> Unsaved
    </span>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <label className="block text-[13px] font-medium text-[var(--color-text)] mb-1">{children}</label>
}

function HintText({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-gray-400 mt-1">{children}</p>
}

function Input({
  value,
  onChange,
  ...props
}: { value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'>) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-[var(--color-text)] placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-primary)] focus:bg-white transition-all"
      {...props}
    />
  )
}

function TextArea({
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  rows?: number
  placeholder?: string
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-[var(--color-text)] placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-primary)] focus:bg-white transition-all resize-none"
    />
  )
}

function SubHeading({ icon: Icon, color, children }: { icon: React.ElementType; color: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className={`w-6 h-6 flex items-center justify-center rounded-full ${color}`}>
        <Icon className="w-3.5 h-3.5" />
      </span>
      <h4 className="text-[13px] font-bold text-[var(--color-text)]">{children}</h4>
    </div>
  )
}

function CoupleSection({
  wedding,
  onUpdate,
  onUpdateExtra,
  uploading,
  onUpload,
}: {
  wedding: WeddingData
  onUpdate: <K extends keyof WeddingData>(field: K, value: WeddingData[K]) => void
  onUpdateExtra: <K extends keyof TemplateExtraData>(field: K, value: TemplateExtraData[K]) => void
  uploading: boolean
  onUpload: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  const extra = wedding.extra || {}
  return (
    <>
      {/* Couple Photo */}
      <div>
        <SectionLabel>Couple Photo</SectionLabel>
        <HintText>This will appear as the main photo on your invitation</HintText>
        <div className="mt-2">
          {wedding.couplePhotoUrl ? (
            <div className="relative w-full h-44 rounded-xl overflow-hidden border border-gray-200 group">
              <img src={wedding.couplePhotoUrl} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => onUpdate('couplePhotoUrl', null)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-36 rounded-xl border-2 border-dashed border-gray-300 hover:border-[var(--color-primary)] cursor-pointer transition-colors bg-gray-50">
              {uploading ? (
                <Loader2 className="w-6 h-6 animate-spin text-[var(--color-text-muted)]" />
              ) : (
                <>
                  <Camera className="w-8 h-8 text-[var(--color-text-muted)] mb-2" />
                  <span className="text-[13px] font-medium text-[var(--color-text-muted)]">Upload Photo</span>
                  <span className="text-xs text-gray-400 mt-0.5">JPG, PNG up to 5MB</span>
                </>
              )}
              <input type="file" accept="image/*" onChange={onUpload} className="hidden" disabled={uploading} />
            </label>
          )}
        </div>
      </div>

      {/* Groom Details */}
      <div className="pt-2">
        <SubHeading icon={Users} color="bg-blue-50 text-blue-500">Groom Details</SubHeading>
        <div className="space-y-3">
          <div>
            <SectionLabel>Groom&apos;s Name *</SectionLabel>
            <Input value={wedding.groomName} onChange={(v) => onUpdate('groomName', v)} placeholder="Full name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <SectionLabel>Father&apos;s Name</SectionLabel>
              <Input value={extra.groomFather || ''} onChange={(v) => onUpdateExtra('groomFather', v)} placeholder="Father's name" />
            </div>
            <div>
              <SectionLabel>Mother&apos;s Name</SectionLabel>
              <Input value={extra.groomMother || ''} onChange={(v) => onUpdateExtra('groomMother', v)} placeholder="Mother's name" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <SectionLabel>Phone</SectionLabel>
              <Input value={extra.groomPhone || ''} onChange={(v) => onUpdateExtra('groomPhone', v)} placeholder="+91 98765 43210" type="tel" />
            </div>
            <div>
              <SectionLabel>Email</SectionLabel>
              <Input value={extra.groomEmail || ''} onChange={(v) => onUpdateExtra('groomEmail', v)} placeholder="email@example.com" type="email" />
            </div>
          </div>
          <div>
            <SectionLabel>Instagram Handle</SectionLabel>
            <Input value={extra.groomInstagram || ''} onChange={(v) => onUpdateExtra('groomInstagram', v)} placeholder="@username" />
          </div>
        </div>
      </div>

      {/* Bride Details */}
      <div className="pt-2">
        <SubHeading icon={Heart} color="bg-pink-50 text-pink-500">Bride Details</SubHeading>
        <div className="space-y-3">
          <div>
            <SectionLabel>Bride&apos;s Name *</SectionLabel>
            <Input value={wedding.brideName} onChange={(v) => onUpdate('brideName', v)} placeholder="Full name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <SectionLabel>Father&apos;s Name</SectionLabel>
              <Input value={extra.brideFather || ''} onChange={(v) => onUpdateExtra('brideFather', v)} placeholder="Father's name" />
            </div>
            <div>
              <SectionLabel>Mother&apos;s Name</SectionLabel>
              <Input value={extra.brideMother || ''} onChange={(v) => onUpdateExtra('brideMother', v)} placeholder="Mother's name" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <SectionLabel>Phone</SectionLabel>
              <Input value={extra.bridePhone || ''} onChange={(v) => onUpdateExtra('bridePhone', v)} placeholder="+91 98765 43210" type="tel" />
            </div>
            <div>
              <SectionLabel>Email</SectionLabel>
              <Input value={extra.brideEmail || ''} onChange={(v) => onUpdateExtra('brideEmail', v)} placeholder="email@example.com" type="email" />
            </div>
          </div>
          <div>
            <SectionLabel>Instagram Handle</SectionLabel>
            <Input value={extra.brideInstagram || ''} onChange={(v) => onUpdateExtra('brideInstagram', v)} placeholder="@username" />
          </div>
        </div>
      </div>

      {/* Wedding Info */}
      <div className="pt-2">
        <SubHeading icon={Sparkles} color="bg-amber-50 text-amber-500">Wedding Info</SubHeading>
        <div className="space-y-3">
          <div>
            <SectionLabel>Wedding Date</SectionLabel>
            <Input type="date" value={extra.weddingDate || ''} onChange={(v) => onUpdateExtra('weddingDate', v)} />
          </div>
          <div>
            <SectionLabel>Tagline</SectionLabel>
            <Input value={wedding.tagline} onChange={(v) => onUpdate('tagline', v)} placeholder="e.g. Two souls, one heart" />
            <HintText>Appears below the couple names</HintText>
          </div>
          <div>
            <SectionLabel>Wedding Hashtag</SectionLabel>
            <Input value={extra.weddingHashtag || ''} onChange={(v) => onUpdateExtra('weddingHashtag', v)} placeholder="#RahulWedsPreeti" />
            <HintText>Guests can use this on social media</HintText>
          </div>
          <div>
            <SectionLabel>Message to Guests</SectionLabel>
            <TextArea
              value={extra.messageToGuests || ''}
              onChange={(v) => onUpdateExtra('messageToGuests', v)}
              rows={3}
              placeholder="A warm message for your guests..."
            />
          </div>
        </div>
      </div>
    </>
  )
}

function EventsSection({
  events,
  onUpdate,
  onAdd,
  onRemove,
  onMove,
}: {
  events: EventData[]
  onUpdate: (index: number, field: keyof EventData, value: string) => void
  onAdd: () => void
  onRemove: (index: number) => void
  onMove: (from: number, to: number) => void
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-semibold text-[var(--color-text)]">Events ({events.length})</h3>
          <p className="text-xs text-gray-400 mt-0.5">Add all your wedding ceremonies</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-white bg-[var(--color-primary)] hover:opacity-90 transition-colors cursor-pointer active:scale-95 whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> Add Event
        </button>
      </div>

      {events.length === 0 && (
        <div className="text-center py-10 px-4">
          <CalendarDays className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-[13px] font-medium text-[var(--color-text)] mb-1">No events yet</p>
          <p className="text-xs text-gray-400 mb-4 max-w-[220px] mx-auto">
            Add events like Mehndi, Sangeet, Haldi, Wedding Ceremony, and Reception
          </p>
        </div>
      )}

      {events.map((event, index) => (
        <div key={event.id} className="bg-gray-50 rounded-xl p-4 space-y-3 border border-gray-200">
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-[13px] font-bold text-[var(--color-primary)]">
              {event.name || `Event ${index + 1}`}
            </span>
            <div className="flex-1" />
            {index > 0 && (
              <button onClick={() => onMove(index, index - 1)} className="p-1.5 rounded-lg text-gray-400 hover:text-[var(--color-primary)] hover:bg-gray-100 cursor-pointer" title="Move up">↑</button>
            )}
            {index < events.length - 1 && (
              <button onClick={() => onMove(index, index + 1)} className="p-1.5 rounded-lg text-gray-400 hover:text-[var(--color-primary)] hover:bg-gray-100 cursor-pointer" title="Move down">↓</button>
            )}
            <button onClick={() => onRemove(index)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div>
            <SectionLabel>Event Name *</SectionLabel>
            <Input value={event.name} onChange={(v) => onUpdate(index, 'name', v)} placeholder="e.g. Haldi, Sangeet, Wedding Ceremony" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><SectionLabel>Date *</SectionLabel><Input type="date" value={event.eventDate} onChange={(v) => onUpdate(index, 'eventDate', v)} /></div>
            <div><SectionLabel>Time</SectionLabel><Input type="time" value={event.eventTime} onChange={(v) => onUpdate(index, 'eventTime', v)} /></div>
          </div>
          <div><SectionLabel>Venue Name</SectionLabel><Input value={event.venueName} onChange={(v) => onUpdate(index, 'venueName', v)} placeholder="e.g. The Grand Palace" /></div>
          <div><SectionLabel>Venue Address</SectionLabel><Input value={event.venueAddress} onChange={(v) => onUpdate(index, 'venueAddress', v)} placeholder="Full address with city and pin code" /></div>
          <div>
            <SectionLabel>Google Maps Link</SectionLabel>
            <Input value={event.mapsLink} onChange={(v) => onUpdate(index, 'mapsLink', v)} placeholder="Paste Google Maps share link" />
            <HintText>Open Google Maps, search your venue, tap Share, and paste the link</HintText>
          </div>
          <div><SectionLabel>Description</SectionLabel><Input value={event.description} onChange={(v) => onUpdate(index, 'description', v)} placeholder="e.g. Join us for an evening of music and dance" /></div>
          <div><SectionLabel>Dress Code</SectionLabel><Input value={event.dressCode} onChange={(v) => onUpdate(index, 'dressCode', v)} placeholder="e.g. Traditional / Pastels / Ethnic Wear" /></div>
        </div>
      ))}
    </>
  )
}

function VenueSection({
  events,
  onUpdate,
}: {
  events: EventData[]
  onUpdate: (index: number, field: keyof EventData, value: string) => void
}) {
  if (events.length === 0) {
    return (
      <div className="text-center py-10 px-4">
        <MapPin className="w-10 h-10 text-gray-300 mx-auto mb-3" />
        <p className="text-[13px] font-medium text-[var(--color-text)] mb-1">No venues to manage</p>
        <p className="text-xs text-gray-400 max-w-[220px] mx-auto">
          Go to the Events section first to add events. Venue details are linked to each event.
        </p>
      </div>
    )
  }

  return (
    <>
      <p className="text-xs text-gray-400 mb-3">
        Quick access to venue details for all your events. Changes here are synced with the Events section.
      </p>
      {events.map((event, index) => (
        <div key={event.id} className="bg-gray-50 rounded-xl p-4 space-y-3 border border-gray-200">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[var(--color-primary)]" />
            <h4 className="text-[13px] font-bold text-[var(--color-primary)]">{event.name || `Event ${index + 1}`}</h4>
          </div>
          <div><SectionLabel>Venue Name</SectionLabel><Input value={event.venueName} onChange={(v) => onUpdate(index, 'venueName', v)} placeholder="e.g. The Grand Palace Banquets" /></div>
          <div><SectionLabel>Full Address</SectionLabel><Input value={event.venueAddress} onChange={(v) => onUpdate(index, 'venueAddress', v)} placeholder="Street, City, State, Pin Code" /></div>
          <div>
            <SectionLabel>Google Maps Link</SectionLabel>
            <Input value={event.mapsLink} onChange={(v) => onUpdate(index, 'mapsLink', v)} placeholder="Paste Google Maps share link here" />
            {event.mapsLink && (
              <a href={event.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-[var(--color-primary)] font-medium mt-1.5 hover:underline">
                <Globe className="w-3 h-3" /> Open in Maps
              </a>
            )}
          </div>
        </div>
      ))}
    </>
  )
}

function PhotosSection({
  photos,
  uploading,
  onUpload,
  onRemove,
}: {
  photos: { id: string; url: string; caption: string; sortOrder: number }[]
  uploading: boolean
  onUpload: (e: ChangeEvent<HTMLInputElement>) => void
  onRemove: (index: number) => void
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-semibold text-[var(--color-text)]">Photo Gallery ({photos.length})</h3>
          <p className="text-xs text-gray-400 mt-0.5">Showcase your best moments</p>
        </div>
        <label className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-white bg-[var(--color-primary)] hover:opacity-90 transition-colors cursor-pointer active:scale-95">
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Camera className="w-3.5 h-3.5" />}
          Add Photos
          <input type="file" accept="image/*" multiple onChange={onUpload} className="hidden" disabled={uploading} />
        </label>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-10 px-4">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <ImageIcon className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-[13px] font-medium text-[var(--color-text)] mb-1">No photos yet</p>
          <p className="text-xs text-gray-400 max-w-[240px] mx-auto">
            Upload your pre-wedding shoot, engagement photos, or any special moments
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            {photos.map((photo, index) => (
              <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group">
                <img src={photo.url} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <button
                  onClick={() => onRemove(index)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500/90 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          {uploading && (
            <div className="flex items-center gap-2 py-2 px-3 bg-blue-50 rounded-xl">
              <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
              <span className="text-xs font-medium text-blue-600">Uploading photo...</span>
            </div>
          )}

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <p className="text-xs text-gray-400">
              <strong>Tip:</strong> Upload high-quality landscape photos for best results. Recommended: 1200x800px or higher.
            </p>
          </div>
        </>
      )}
    </>
  )
}

function StorySection({
  wedding,
  onUpdate,
  onUpdateExtra,
}: {
  wedding: WeddingData
  onUpdate: <K extends keyof WeddingData>(field: K, value: WeddingData[K]) => void
  onUpdateExtra: <K extends keyof TemplateExtraData>(field: K, value: TemplateExtraData[K]) => void
}) {
  const extra = wedding.extra || {}
  const storyText = wedding.storyText || ''
  return (
    <>
      <div>
        <SubHeading icon={Heart} color="bg-pink-50 text-pink-500">How We Met</SubHeading>
        <p className="text-xs text-gray-400 mb-2">Where and how did you first cross paths?</p>
        <TextArea value={extra.howWeMet || ''} onChange={(v) => onUpdateExtra('howWeMet', v)} rows={4} placeholder="We met at a college fest in 2019..." />
      </div>

      <div>
        <SubHeading icon={Sparkles} color="bg-amber-50 text-amber-500">The Proposal</SubHeading>
        <p className="text-xs text-gray-400 mb-2">How did the proposal happen? Make it memorable!</p>
        <TextArea value={extra.theProposal || ''} onChange={(v) => onUpdateExtra('theProposal', v)} rows={4} placeholder="It was a rainy evening when..." />
      </div>

      <div>
        <SubHeading icon={BookOpen} color="bg-red-50 text-[var(--color-primary)]">Our Love Story</SubHeading>
        <p className="text-xs text-gray-400 mb-2">Share the full journey — this is the main story on your invitation.</p>
        <TextArea value={storyText} onChange={(v) => onUpdate('storyText', v)} rows={8} placeholder="Write your love story here. Include your favorite memories, trips, and the moments that brought you closer..." />
        <p className="text-xs text-gray-400 mt-1 text-right">{storyText.length} characters</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
        <p className="text-xs text-amber-700">
          <strong>Tip:</strong> Keep your story personal and warm. Guests love reading about how couples met and the special moments that led to the big day.
        </p>
      </div>
    </>
  )
}

function ToggleSwitch({
  enabled,
  onChange,
}: {
  enabled: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
        enabled ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

function SettingsSection({
  wedding,
  onUpdate,
  onUpdateExtra,
}: {
  wedding: WeddingData
  onUpdate: <K extends keyof WeddingData>(field: K, value: WeddingData[K]) => void
  onUpdateExtra: <K extends keyof TemplateExtraData>(field: K, value: TemplateExtraData[K]) => void
}) {
  const extra = wedding.extra || {}
  return (
    <>
      {/* Template Selection */}
      <div>
        <SubHeading icon={Sparkles} color="bg-purple-50 text-purple-500">Template</SubHeading>
        <div className="grid grid-cols-2 gap-2.5">
          {templates.map((t) => {
            const selected = wedding.templateId === t.id
            return (
              <button
                key={t.id}
                onClick={() => onUpdate('templateId', t.id)}
                className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer active:scale-[0.98] ${
                  selected ? 'border-[var(--color-primary)] shadow-md ring-2 ring-[var(--color-primary)]/20' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div
                  className="h-16 flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1] || t.colors[0]})` }}
                >
                  {selected && (
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <Check className="w-3 h-3 text-[var(--color-primary)]" />
                    </div>
                  )}
                </div>
                <div className="px-2 py-1.5">
                  <p className="text-xs font-semibold text-[var(--color-text)] truncate">{t.name}</p>
                </div>
              </button>
            )
          })}
        </div>
        <div className="mt-2 bg-gray-50 rounded-lg p-2.5">
          <p className="text-xs text-[var(--color-text)]">
            <strong>Active:</strong> {getTemplate(wedding.templateId)?.name || wedding.templateId}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">{getTemplate(wedding.templateId)?.description}</p>
        </div>
      </div>

      {/* URL Settings */}
      <div className="pt-3 border-t border-gray-100">
        <SubHeading icon={Globe} color="bg-blue-50 text-blue-500">Invitation URL</SubHeading>
        <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl border border-gray-200 px-3 py-2.5">
          <span className="text-xs text-gray-400 shrink-0">nimantran.com/</span>
          <input
            value={wedding.slug}
            onChange={(e) => onUpdate('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
            placeholder="your-custom-slug"
            className="flex-1 text-sm font-medium text-[var(--color-text)] bg-transparent focus:outline-none min-w-0"
          />
        </div>
        <HintText>Share this URL with your guests. Use lowercase letters, numbers, and hyphens.</HintText>
      </div>

      {/* Feature Toggles */}
      <div className="pt-3 border-t border-gray-100">
        <SubHeading icon={Settings} color="bg-green-50 text-green-600">Features</SubHeading>
        <div className="space-y-0.5">
          <div className="flex items-center justify-between py-3 px-1">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-[13px] font-medium text-[var(--color-text)]">RSVP</p>
                <p className="text-xs text-gray-400">Let guests confirm attendance</p>
              </div>
            </div>
            <ToggleSwitch enabled={extra.rsvpEnabled !== false} onChange={(v) => onUpdateExtra('rsvpEnabled', v)} />
          </div>

          <div className="flex items-center justify-between py-3 px-1 border-t border-gray-100">
            <div className="flex items-center gap-2.5">
              <Music className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-[13px] font-medium text-[var(--color-text)]">Background Music</p>
                <p className="text-xs text-gray-400">Play music when invite opens</p>
              </div>
            </div>
            <ToggleSwitch enabled={extra.musicEnabled !== false} onChange={(v) => onUpdateExtra('musicEnabled', v)} />
          </div>

          <div className="flex items-center justify-between py-3 px-1 border-t border-gray-100">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-[13px] font-medium text-[var(--color-text)]">Password Protected</p>
                <p className="text-xs text-gray-400">Only people with password can view</p>
              </div>
            </div>
            <ToggleSwitch enabled={extra.passwordProtected || false} onChange={(v) => onUpdateExtra('passwordProtected', v)} />
          </div>
        </div>

        {extra.passwordProtected && (
          <div className="mt-2 pl-7">
            <SectionLabel>Invite Password</SectionLabel>
            <Input value={extra.invitePassword || ''} onChange={(v) => onUpdateExtra('invitePassword', v)} placeholder="Enter a password for your invite" />
          </div>
        )}
      </div>

      {/* Status */}
      <div className="pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between py-2 px-1">
          <span className="text-[13px] text-gray-400">Status</span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            wedding.status === 'PUBLISHED'
              ? 'bg-green-100 text-green-700'
              : wedding.status === 'ARCHIVED'
                ? 'bg-gray-100 text-gray-600'
                : 'bg-amber-100 text-amber-700'
          }`}>
            {wedding.status}
          </span>
        </div>
      </div>
    </>
  )
}

const TEMPLATE_URL_MAP: Record<string, string> = {
  'royal-rajwada': '/templates/royal-rajwada.html',
  'golden-anniversary': '/templates/golden-anniversary.html',
  'theatre-wedding': '/templates/theatre-wedding.html',
}

function injectDataIntoTemplate(doc: Document, templateId: string, wedding: WeddingData) {
  try {
    if (templateId === 'royal-rajwada') {
      const brideName = doc.querySelector('.bride-name')
      if (brideName) brideName.textContent = wedding.brideName || 'Bride'
      const groomName = doc.querySelector('.groom-name')
      if (groomName) groomName.textContent = wedding.groomName || 'Groom'
      const cardNames = doc.querySelector('.card-names-small')
      if (cardNames) cardNames.textContent = `${wedding.brideName || 'Bride'} & ${wedding.groomName || 'Groom'}`

      if (wedding.events.length > 0) {
        const evt = wedding.events[0]
        if (evt.eventDate) {
          const dateEl = doc.querySelector('.card-date-small')
          if (dateEl) {
            const d = new Date(evt.eventDate + 'T00:00:00')
            dateEl.textContent = `${d.getDate()} · ${(d.getMonth() + 1).toString().padStart(2, '0')} · ${d.getFullYear()}`
          }
        }
        if (evt.venueName) {
          const venueEls = doc.querySelectorAll('.venue-name')
          venueEls.forEach((el) => { el.textContent = evt.venueName })
        }
        if (evt.venueAddress) {
          const addrEls = doc.querySelectorAll('.venue-address, .venue-addr')
          addrEls.forEach((el) => { el.textContent = evt.venueAddress })
        }
      }
    } else if (templateId === 'golden-anniversary') {
      const nameLines = doc.querySelectorAll('.couple-names .name-line')
      if (nameLines.length >= 2) {
        nameLines[0].textContent = wedding.brideName || 'Bride'
        nameLines[1].textContent = wedding.groomName || 'Groom'
      }
    } else if (templateId === 'theatre-wedding') {
      const namesBlock = doc.querySelector('.names-block')
      if (namesBlock) {
        namesBlock.innerHTML = `${wedding.groomName || 'Groom'}<span class="names-amp">&amp;</span>${wedding.brideName || 'Bride'}`
      }
      if (wedding.tagline) {
        const tagline = doc.querySelector('.tagline')
        if (tagline) tagline.textContent = wedding.tagline
      }
      if (wedding.events.length > 0) {
        const evt = wedding.events[0]
        if (evt.venueName) {
          const vn = doc.querySelector('.venue-name')
          if (vn) vn.textContent = evt.venueName
        }
        if (evt.venueAddress) {
          const va = doc.querySelector('.venue-addr')
          if (va) va.textContent = evt.venueAddress
        }
        if (evt.eventDate) {
          const vd = doc.querySelector('.venue-date')
          if (vd) {
            const d = new Date(evt.eventDate + 'T00:00:00')
            vd.textContent = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
          }
        }
      }
    }
  } catch {
    // silently ignore injection errors
  }
}

function LiveTemplatePreview({
  wedding,
  saveStatus,
  onPublish,
  publishing,
  viewMode,
  onViewModeChange: _onViewModeChange,
}: {
  wedding: WeddingData
  saveStatus: 'saved' | 'saving' | 'unsaved'
  onPublish: () => void
  publishing: boolean
  viewMode: 'mobile' | 'desktop'
  onViewModeChange: (mode: 'mobile' | 'desktop') => void
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dims, setDims] = useState({ w: 390, h: 760 })

  const PHONE_W = 390
  const PHONE_H = 760

  const templateUrl = TEMPLATE_URL_MAP[wedding.templateId]

  useEffect(() => {
    setIframeLoaded(false)
  }, [wedding.templateId])

  useEffect(() => {
    if (!iframeLoaded || !iframeRef.current) return
    try {
      const doc = iframeRef.current.contentDocument
      if (doc) injectDataIntoTemplate(doc, wedding.templateId, wedding)
    } catch {
      // cross-origin guard
    }
  }, [iframeLoaded, wedding.brideName, wedding.groomName, wedding.tagline, wedding.events, wedding.templateId])

  useEffect(() => {
    function updateDims() {
      if (!containerRef.current) return
      // 16px padding on each side
      const availW = containerRef.current.offsetWidth - 32
      const availH = containerRef.current.offsetHeight - 16
      const scaleW = availW / PHONE_W
      const scaleH = availH / PHONE_H
      const s = Math.min(scaleW, scaleH, 1)
      setDims({ w: Math.round(PHONE_W * s), h: Math.round(PHONE_H * s) })
    }
    updateDims()
    window.addEventListener('resize', updateDims)
    return () => window.removeEventListener('resize', updateDims)
  }, [])

  if (!templateUrl) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center text-gray-400">
          <Eye className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium">Preview not available for this template</p>
          <p className="text-xs mt-1">Preview will be added soon</p>
        </div>
      </div>
    )
  }

  const scale = dims.w / PHONE_W

  return (
    <div ref={containerRef} className="flex-1 relative overflow-hidden">


      {/* Mobile phone frame */}
      {viewMode === 'mobile' && (() => {
        // All measurements scale with the rendered phone width
        const r = dims.w / PHONE_W            // scale ratio
        const bezel = Math.round(8 * r)        // thin bezel ~8px at full size
        const vBezelTop = Math.round(12 * r)
        const vBezelBot = Math.round(18 * r)
        const shellR = Math.round(52 * r)
        const screenR = Math.round(44 * r)
        const btnW = Math.max(2, Math.round(3 * r))
        return (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden py-2">
            <div
              className="relative flex-shrink-0"
              style={{
                width: dims.w + bezel * 2,
                borderRadius: shellR,
                background: 'linear-gradient(160deg, #2a2d3a 0%, #1a1c26 60%, #12141c 100%)',
                padding: `${vBezelTop}px ${bezel}px ${vBezelBot}px`,
                boxShadow: '0 0 0 1px rgba(255,255,255,0.07), inset 0 0 0 1px rgba(0,0,0,0.9), 0 30px 60px rgba(0,0,0,0.45)',
              }}
            >
              {/* Side buttons — proportionally positioned */}
              <div className="absolute rounded-l-full" style={{ left: -btnW, top: Math.round(dims.h * 0.12), width: btnW, height: Math.round(dims.h * 0.04), background: '#2a2d3a' }} />
              <div className="absolute rounded-l-full" style={{ left: -btnW, top: Math.round(dims.h * 0.18), width: btnW, height: Math.round(dims.h * 0.065), background: '#2a2d3a' }} />
              <div className="absolute rounded-l-full" style={{ left: -btnW, top: Math.round(dims.h * 0.26), width: btnW, height: Math.round(dims.h * 0.065), background: '#2a2d3a' }} />
              <div className="absolute rounded-r-full" style={{ right: -btnW, top: Math.round(dims.h * 0.2), width: btnW, height: Math.round(dims.h * 0.09), background: '#2a2d3a' }} />

              {/* Screen */}
              <div style={{ borderRadius: screenR, overflow: 'hidden', background: '#000', padding: 1 }}>
                <div style={{ borderRadius: screenR - 1, overflow: 'hidden', position: 'relative', width: dims.w, height: dims.h }}>
                  {/* Dynamic Island */}
                  <div style={{ position: 'absolute', top: Math.round(dims.h * 0.012), left: '50%', transform: 'translateX(-50%)', width: Math.round(dims.w * 0.28), height: Math.round(dims.h * 0.022), background: '#000', borderRadius: 20, zIndex: 10 }} />
                  <iframe
                    ref={iframeRef}
                    src={templateUrl}
                    style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: 'top left', border: 'none', display: 'block' }}
                    onLoad={() => {
                      setIframeLoaded(true)
                      if (iframeRef.current) {
                        try {
                          const doc = iframeRef.current.contentDocument
                          if (doc) injectDataIntoTemplate(doc, wedding.templateId, wedding)
                        } catch { /* cross-origin guard */ }
                      }
                    }}
                    title="Template Preview"
                  />
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white">
                      <div className="text-center">
                        <Loader2 className="w-6 h-6 animate-spin text-gray-400 mx-auto mb-2" />
                        <p className="text-xs text-gray-400">Loading template...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Home indicator */}
              <div className="mx-auto rounded-full" style={{ marginTop: Math.round(6 * r), width: Math.round(dims.w * 0.28), height: Math.max(2, Math.round(4 * r)), background: 'rgba(255,255,255,0.18)' }} />
            </div>
          </div>
        )
      })()}

      {/* Desktop browser frame */}
      {viewMode === 'desktop' && (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden px-6 py-3">
          <div className="w-full max-w-4xl h-full flex flex-col">
            {/* Browser chrome */}
            <div className="bg-[#e4e4e4] rounded-t-xl px-4 pt-2.5 pb-2 flex items-center gap-3 border border-gray-300 border-b-0 shrink-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 bg-white rounded px-3 py-0.5 text-[11px] text-gray-400 border border-gray-200 truncate">
                nimantran.app/{wedding.slug}
              </div>
            </div>
            {/* Viewport */}
            <div className="flex-1 border border-gray-300 border-t-0 rounded-b-xl overflow-hidden shadow-lg relative">
              <iframe
                src={templateUrl}
                className="w-full h-full border-0 block"
                onLoad={(e) => {
                  try {
                    const doc = (e.target as HTMLIFrameElement).contentDocument
                    if (doc) injectDataIntoTemplate(doc, wedding.templateId, wedding)
                  } catch { /* cross-origin guard */ }
                }}
                title="Template Desktop Preview"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MobileTemplatePreview({ wedding }: { wedding: WeddingData }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  const templateUrl = TEMPLATE_URL_MAP[wedding.templateId]

  useEffect(() => {
    if (!iframeLoaded || !iframeRef.current) return
    try {
      const doc = iframeRef.current.contentDocument
      if (doc) injectDataIntoTemplate(doc, wedding.templateId, wedding)
    } catch {
      // cross-origin guard
    }
  }, [iframeLoaded, wedding.brideName, wedding.groomName, wedding.tagline, wedding.events, wedding.templateId])

  if (!templateUrl) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center text-gray-400">
          <Eye className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium">Preview not available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      <iframe
        ref={iframeRef}
        src={templateUrl}
        className="w-full h-full border-0 block"
        onLoad={() => {
          setIframeLoaded(true)
          if (iframeRef.current) {
            try {
              const doc = iframeRef.current.contentDocument
              if (doc) injectDataIntoTemplate(doc, wedding.templateId, wedding)
            } catch {
              // cross-origin guard
            }
          }
        }}
        title="Template Preview"
      />
      {!iframeLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <div className="text-center">
            <Loader2 className="w-6 h-6 animate-spin text-gray-400 mx-auto mb-2" />
            <p className="text-xs text-gray-400">Loading preview...</p>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================
   PUBLISH FLOW OVERLAY — Choose Plan → Payment → You're Live!
   ============================================================ */

interface Plan {
  id: string
  name: string
  price: number
  features: string
  badge?: string
}

const PLANS: Plan[] = [
  { id: 'premium', name: 'Premium', price: 1499, features: 'All templates · Unlimited RSVP · Gallery · 12 months', badge: 'Most Popular' },
  { id: 'starter', name: 'Starter', price: 999, features: '1 template · Basic RSVP · 6 months' },
  { id: 'royal', name: 'Royal', price: 3499, features: 'Custom domain included · Designer · Video · 24 months' },
]

const DOMAIN_EXTENSIONS = ['.wedding', '.love', '.in', '.co']
const PAYMENT_METHODS = ['UPI / GPay', 'Credit Card', 'Debit Card', 'Net Banking']

function PublishFlowOverlay({
  wedding,
  publishing,
  onPublish,
  onClose,
  onOpenDashboard,
}: {
  wedding: WeddingData
  publishing: boolean
  onPublish: () => Promise<boolean | undefined>
  onClose: () => void
  onOpenDashboard: () => void
}) {
  const [step, setStep] = useState<'plan' | 'payment' | 'live'>('plan')
  const [selectedPlan, setSelectedPlan] = useState<string>('premium')
  const [domainEnabled, setDomainEnabled] = useState(true)
  const [domainName, setDomainName] = useState(
    wedding.slug || `${wedding.groomName.toLowerCase()}${wedding.brideName.toLowerCase()}`.replace(/[^a-z0-9]/g, '')
  )
  const [domainExt, setDomainExt] = useState('.wedding')
  const [paymentMethod, setPaymentMethod] = useState('UPI / GPay')
  const [processing, setProcessing] = useState(false)

  const plan = PLANS.find(p => p.id === selectedPlan)!
  const domainPrice = domainEnabled ? 999 : 0
  const subtotal = plan.price + domainPrice
  const gst = Math.round(subtotal * 0.18)
  const total = subtotal + gst

  const firstEvent = wedding.events[0]
  const eventDateStr = firstEvent?.eventDate
    ? new Date(firstEvent.eventDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''
  const inviteUrl = domainEnabled && domainName
    ? `${domainName}${domainExt}`
    : `nimantran.com/${wedding.slug}`

  async function handlePay() {
    setProcessing(true)
    const success = await onPublish()
    setProcessing(false)
    if (success) {
      setStep('live')
    }
  }

  function handleWhatsAppShare() {
    const text = `💍 ${wedding.groomName} weds ${wedding.brideName}\nYou're invited to our wedding!${eventDateStr ? `\n📅 ${eventDateStr}` : ''}${firstEvent?.venueName ? ` · ${firstEvent.venueName}` : ''}\n\nView & RSVP → ${inviteUrl}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto" style={{ background: 'linear-gradient(135deg, #fdf6f0 0%, #fff8f5 100%)' }}>

      {/* ====== STEP 1: CHOOSE PLAN ====== */}
      {step === 'plan' && (
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-black/[0.06] px-4 py-3 flex items-center">
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
              <ArrowLeft className="w-5 h-5 text-[var(--color-text)]" />
            </button>
            <div className="flex-1 text-center pr-9">
              <h1 className="font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-text)]">Choose Your Plan</h1>
              <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Publish your invitation today</p>
            </div>
          </header>

          <div className="flex-1 px-4 py-6 pb-10 max-w-lg mx-auto w-full space-y-6">

            {/* Plan cards */}
            <div className="space-y-3">
              {PLANS.map((p) => {
                const isSelected = selectedPlan === p.id
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPlan(p.id)}
                    className={`relative w-full text-left rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'border-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/10'
                        : 'border-transparent bg-white shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/30'
                    }`}
                    style={isSelected ? { background: 'linear-gradient(135deg, rgba(139,26,26,0.04) 0%, rgba(212,175,55,0.06) 100%)' } : {}}
                  >
                    {p.badge && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] text-white text-[9px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl uppercase tracking-widest">
                          {p.badge}
                        </div>
                      </div>
                    )}
                    <div className="p-4 flex items-center gap-4">
                      {/* Radio */}
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'border-[var(--color-primary)]' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-base font-bold ${isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>{p.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5 leading-relaxed">{p.features}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className={`text-xl font-black ${isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>₹{p.price.toLocaleString('en-IN')}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)]">one-time</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Custom Domain Add-on */}
            <div>
              <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-3 px-1">Add-on (Optional)</p>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 p-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-gold)]/10 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[var(--color-text)]">Custom Domain</p>
                    <p className="text-xs text-[var(--color-text-muted)] truncate">
                      {domainName || 'yourname'}{domainExt} instead of a long URL
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-[var(--color-primary)]">+₹999/yr</span>
                    <button
                      onClick={() => setDomainEnabled(!domainEnabled)}
                      className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${domainEnabled ? 'bg-[var(--color-primary)]' : 'bg-gray-200'}`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${domainEnabled ? 'left-[22px]' : 'left-0.5'}`} />
                    </button>
                  </div>
                </div>

                {domainEnabled && (
                  <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
                    <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 overflow-hidden focus-within:border-[var(--color-primary)] transition-colors">
                      <span className="px-3 py-2.5 text-xs text-gray-400 shrink-0">nimantran.com/</span>
                      <input
                        value={domainName}
                        onChange={(e) => setDomainName(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                        className="flex-1 py-2.5 pr-3 text-sm font-medium text-[var(--color-text)] outline-none bg-transparent"
                        placeholder="your-name"
                      />
                    </div>

                    <div className="flex gap-2">
                      {DOMAIN_EXTENSIONS.map((ext) => (
                        <button
                          key={ext}
                          onClick={() => setDomainExt(ext)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            domainExt === ext
                              ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                              : 'border-gray-200 bg-white text-[var(--color-text-muted)] hover:border-gray-300'
                          }`}
                        >
                          {ext}
                        </button>
                      ))}
                    </div>

                    {domainName && (
                      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="text-xs font-semibold text-emerald-700">{domainName}{domainExt} is available!</span>
                        </div>
                        <span className="text-xs font-bold text-emerald-600">₹999/yr</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Price summary */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-2">
              <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                <span>{plan.name} plan</span>
                <span>₹{plan.price.toLocaleString('en-IN')}</span>
              </div>
              {domainEnabled && (
                <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                  <span>Custom domain</span>
                  <span>₹999</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-[var(--color-text-muted)]">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-bold text-[var(--color-text)] text-base pt-2 border-t border-gray-100">
                <span>Total</span>
                <span className="text-[var(--color-primary)]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* CTA — inline, right below the price summary */}
            <button
              onClick={() => setStep('payment')}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] hover:shadow-lg hover:shadow-[var(--color-primary)]/25 hover:-translate-y-px transition-all cursor-pointer"
            >
              Continue to Payment
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====== STEP 2: PAYMENT ====== */}
      {step === 'payment' && (
        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center">
            <button onClick={() => setStep('plan')} className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
              <ArrowLeft className="w-5 h-5 text-[var(--color-text)]" />
            </button>
            <h1 className="flex-1 text-center font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-text)] pr-9">Payment</h1>
          </header>

          <div className="flex-1 p-4 pb-10 max-w-lg mx-auto w-full">
            {/* Payment Methods */}
            <p className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-widest mb-3">Pay With</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all cursor-pointer ${
                    paymentMethod === method
                      ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-primary)]/[0.03]'
                      : 'border-gray-200 text-[var(--color-text-muted)] hover:border-gray-300'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>

            {/* Order Summary */}
            <div className="rounded-2xl border border-gray-200 overflow-hidden">
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold text-[var(--color-text)]">{plan.name} Plan</p>
                  </div>
                  <span className="text-sm font-bold text-[var(--color-text)]">₹{plan.price.toLocaleString('en-IN')}</span>
                </div>

                {domainEnabled && (
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      <span className="text-sm font-semibold text-[var(--color-primary)]">Custom Domain</span>
                    </div>
                    <span className="text-sm text-[var(--color-text-muted)]">{domainExt} — ₹999</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-sm text-[var(--color-text-muted)]">GST (18%)</span>
                  <span className="text-sm text-[var(--color-text-muted)]">₹{gst.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 p-4 bg-gray-50">
                <div className="flex justify-between items-center">
                  <span className="text-base font-bold text-[var(--color-text)]">Total</span>
                  <span className="text-xl font-bold text-[var(--color-text)]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Pay CTA — inline */}
            <div className="mt-6 space-y-2">
              <button
                onClick={handlePay}
                disabled={processing || publishing}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] hover:shadow-lg hover:shadow-[var(--color-primary)]/25 hover:-translate-y-px transition-all disabled:opacity-50 cursor-pointer"
              >
                {processing || publishing ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                  </span>
                ) : (
                  `Pay ₹${total.toLocaleString('en-IN')} Securely`
                )}
              </button>
              <p className="text-center text-[11px] text-[var(--color-text-muted)]">🔒 Secured by Razorpay · 7-day refund guarantee</p>
            </div>
          </div>
        </div>
      )}

      {/* ====== STEP 3: YOU'RE LIVE! ====== */}
      {step === 'live' && (
        <div className="min-h-screen flex flex-col">
          {/* Celebration Header */}
          <div className="bg-gradient-to-b from-[var(--color-cream)] to-white pt-10 pb-6 text-center px-4">
            <p className="text-4xl mb-3">🎉</p>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-primary)] mb-2">
              You&apos;re Live!
            </h1>
            <p className="text-sm text-[var(--color-text-muted)]">Share your invitation with guests now.</p>
          </div>

          <div className="flex-1 p-4 pb-28 max-w-lg mx-auto w-full space-y-4">
            {/* Domain Status */}
            {domainEnabled && domainName && (
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">✅</span>
                  <span className="text-sm font-bold text-[var(--color-text)]">Custom Domain Active</span>
                </div>
                <div className="bg-gray-50 rounded-xl px-4 py-2.5 mb-2">
                  <span className="text-sm font-mono font-medium text-[var(--color-text)]">{domainName}{domainExt}</span>
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)]">DNS setup complete · SSL active · Auto-renews in 365 days</p>
              </div>
            )}

            {/* Share on WhatsApp */}
            <button
              onClick={handleWhatsAppShare}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#22c55e] transition-all cursor-pointer shadow-lg shadow-[#25D366]/20"
            >
              <span className="text-lg">📱</span>
              Share on WhatsApp
            </button>

            {/* WhatsApp Message Preview */}
            <div className="rounded-2xl border border-gray-200 p-4">
              <p className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-widest mb-3">WhatsApp Message Preview</p>
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-[var(--color-text)]">
                  💍 {wedding.groomName} weds {wedding.brideName}
                </p>
                <p className="text-sm text-[var(--color-text-light)]">You&apos;re invited to our wedding!</p>
                {(eventDateStr || firstEvent?.venueName) && (
                  <p className="text-sm text-[var(--color-text-light)]">
                    📅 {eventDateStr}{firstEvent?.venueName ? ` · ${firstEvent.venueName}` : ''}
                  </p>
                )}
                <p className="text-sm text-[var(--color-text-light)]">
                  View & RSVP → <span className="text-[var(--color-primary)] font-medium">{inviteUrl}</span>
                </p>
              </div>
            </div>

            {/* Analytics Preview */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'VIEWS', value: '0' },
                { label: 'RSVPS', value: '0' },
                { label: 'GOING', value: '0' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-4 text-center">
                  <p className="text-2xl font-bold text-[var(--color-primary)]">{stat.value}</p>
                  <p className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions — inline */}
          <div className="mt-6 space-y-2 max-w-lg mx-auto w-full px-4 pb-10">
            <button
              onClick={onOpenDashboard}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] hover:shadow-lg hover:shadow-[var(--color-primary)]/25 hover:-translate-y-px transition-all cursor-pointer"
            >
              Open Dashboard
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-2xl text-sm font-medium text-[var(--color-text-muted)] hover:bg-gray-50 transition-all cursor-pointer"
            >
              Back to Editor
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
