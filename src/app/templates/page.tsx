'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { templates, type TemplateConfig } from '@/lib/templates'
import { Sparkles, ArrowLeft, Search, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

const categories = ['all', 'wedding', 'birthday', 'anniversary', 'engagement', 'other'] as const

export default function TemplatesPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [creatingId, setCreatingId] = useState<string | null>(null)

  const filtered = templates.filter((t) => {
    const matchSearch =
      !search ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'all' || t.category === category
    return matchSearch && matchCategory
  })

  async function handleUseTemplate(template: TemplateConfig) {
    setCreatingId(template.id)
    try {
      const res = await fetch('/api/weddings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: template.id,
          brideName: 'Bride',
          groomName: 'Groom',
        }),
      })

      if (res.status === 401) {
        router.push(`/login?redirect=/templates`)
        return
      }

      const data = await res.json()
      if (!data.success) {
        toast.error(data.message || 'Failed to create invitation')
        return
      }

      toast.success('Invitation created! Redirecting to editor...')
      router.push(`/dashboard/${data.wedding.id}/edit`)
    } catch {
      toast.error('Something went wrong')
    } finally {
      setCreatingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-[var(--color-text)]" />
          </button>
          <div className="flex-1">
            <h1 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-text)]">
              Choose a Template
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] hidden sm:block">
              Pick a design that matches your celebration
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-white text-[var(--color-text-light)] border border-gray-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--color-text-muted)] text-lg">No templates found</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                creating={creatingId === template.id}
                onUse={() => handleUseTemplate(template)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function TemplateCard({
  template,
  creating,
  onUse,
}: {
  template: TemplateConfig
  creating: boolean
  onUse: () => void
}) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div
        className="relative h-48 flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`,
        }}
      >
        <Sparkles className="w-12 h-12" style={{ color: template.colors[2] || '#fff' }} />
        {template.badge && (
          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[var(--color-primary)]">
            {template.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
            {template.name}
          </h3>
        </div>
        <p className="text-sm text-[var(--color-text-light)] mb-1">{template.description}</p>
        <span className="inline-block text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2 py-0.5 rounded-full capitalize mb-4">
          {template.category}
        </span>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {template.colors.map((color, i) => (
              <span
                key={i}
                className="w-5 h-5 rounded-full border border-gray-200"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex-1" />
          <button
            onClick={onUse}
            disabled={creating}
            className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] hover:shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Use This'}
          </button>
        </div>
      </div>
    </div>
  )
}
