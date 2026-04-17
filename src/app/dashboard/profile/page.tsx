'use client'

import { useState, useEffect } from 'react'
import { User, Mail, Phone, Calendar, Save, Loader2, Settings } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface UserProfile {
  id: string
  phone: string
  name: string | null
  email: string | null
  createdAt: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    fetch('/api/user/profile')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user)
          setName(data.user.name || '')
          setEmail(data.user.email || '')
        }
      })
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false))
  }, [])

  async function handleSave() {
    setSaving(true)
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user)
        toast.success('Profile updated!')
      } else {
        toast.error(data.message || 'Failed to update')
      }
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-12 text-center">
        <p className="text-[var(--color-text-muted)]">Could not load profile.</p>
      </div>
    )
  }

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const hasChanges = name !== (user.name || '') || email !== (user.email || '')

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8">
      <div className="mb-5 md:mb-6">
        <h1 className="font-[family-name:var(--font-heading)] text-xl md:text-3xl font-bold text-[var(--color-text)]">
          My Profile
        </h1>
        <p className="text-xs md:text-sm text-[var(--color-text-muted)] mt-1">
          Manage your account details
        </p>
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-black/[0.06] shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] px-5 md:px-6 py-6 md:py-8 text-center">
          <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-3">
            <User className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
          <p className="text-white/80 text-sm flex items-center justify-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            {user.phone}
          </p>
          <p className="text-white/60 text-xs mt-1.5 flex items-center justify-center gap-1.5">
            <Calendar className="w-3 h-3" />
            Member since {memberSince}
          </p>
        </div>

        <div className="p-4 md:p-6 space-y-4 md:space-y-5">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/[0.08] bg-[var(--color-cream)]/50 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/[0.08] bg-[var(--color-cream)]/50 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]/30 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
            <button
              onClick={handleSave}
              disabled={saving || !hasChanges}
              className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
            <button
              onClick={() => router.push('/dashboard/settings')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-black/[0.06] text-[var(--color-text-muted)] hover:bg-black/[0.03] transition-all cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              Account Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
