'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  LogOut,
  Trash2,
  User,
  Shield,
  AlertTriangle,
  Loader2,
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const router = useRouter()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  function handleLogout() {
    document.cookie = 'nimantran_token=; path=/; max-age=0'
    router.push('/login')
  }

  async function handleDeleteAccount() {
    if (confirmText !== 'DELETE') return

    setDeleting(true)
    try {
      const res = await fetch('/api/user/profile', { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        toast.success('Account deleted. Goodbye!')
        router.push('/')
      } else {
        toast.error(data.message || 'Failed to delete account')
      }
    } catch {
      toast.error('Failed to delete account')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8">
      <div className="mb-5 md:mb-6">
        <h1 className="font-[family-name:var(--font-heading)] text-xl md:text-3xl font-bold text-[var(--color-text)]">
          Account Settings
        </h1>
        <p className="text-xs md:text-sm text-[var(--color-text-muted)] mt-1">
          Manage your account preferences
        </p>
      </div>

      <div className="max-w-2xl space-y-3 md:space-y-4">
        {/* Profile link */}
        <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-4 md:p-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[var(--color-primary)]/[0.06] flex items-center justify-center shrink-0">
              <User className="w-4 h-4 md:w-5 md:h-5 text-[var(--color-primary)]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-[var(--color-text)]">Edit Profile</p>
              <p className="text-[11px] md:text-xs text-[var(--color-text-muted)] mt-0.5 truncate">
                Update your name and email address
              </p>
            </div>
            <button
              onClick={() => router.push('/dashboard/profile')}
              className="px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium border border-black/[0.06] text-[var(--color-text-muted)] hover:bg-black/[0.03] hover:text-[var(--color-text)] transition-all cursor-pointer shrink-0"
            >
              Edit
            </button>
          </div>
        </div>

        {/* Security / Session */}
        <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-4 md:p-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-[var(--color-text)]">Session</p>
              <p className="text-[11px] md:text-xs text-[var(--color-text-muted)] mt-0.5">
                Sign out of your current session
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium text-red-500 border border-red-200 hover:bg-red-50 transition-all cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5 md:w-4 md:h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-white rounded-2xl border border-red-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-red-50/60 border-b border-red-100">
            <p className="text-sm font-semibold text-red-700 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Danger Zone
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-[var(--color-text)]">Delete Account</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  Permanently delete your account and all invitations. This action cannot be undone.
                </p>
              </div>
            </div>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Delete My Account
              </button>
            ) : (
              <div className="mt-4 p-4 bg-red-50/50 rounded-xl border border-red-100">
                <p className="text-sm text-red-700 mb-3">
                  Type <strong>DELETE</strong> to confirm account deletion:
                </p>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="Type DELETE"
                  className="w-full px-3 py-2 rounded-lg border border-red-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 mb-3"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDeleteAccount}
                    disabled={confirmText !== 'DELETE' || deleting}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => {
                      setShowDeleteConfirm(false)
                      setConfirmText('')
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--color-text-muted)] hover:bg-black/[0.03] transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
