'use client'

import { Copy, MessageCircle, Mail, Smartphone, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  publicUrl: string
  title?: string
}

const shareMessage = (url: string) =>
  `We're getting married! View our wedding invitation: ${url}`

export function ShareModal({ isOpen, onClose, publicUrl, title = "We're getting married!" }: ShareModalProps) {
  if (!isOpen) return null

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl)
    toast.success('Link copied to clipboard!')
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(shareMessage(publicUrl))
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleSms = () => {
    const text = encodeURIComponent(shareMessage(publicUrl))
    window.open(`sms:?body=${text}`, '_self')
  }

  const handleEmail = () => {
    const subject = encodeURIComponent(title)
    const body = encodeURIComponent(shareMessage(publicUrl))
    window.open(`mailto:?subject=${subject}&body=${body}`, '_self')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-xl mx-4">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
            Share Invitation
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-[var(--color-text-muted)] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">Public URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-[var(--color-text)]"
              />
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">Share via</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleWhatsApp}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-colors cursor-pointer text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium text-[var(--color-text)]">WhatsApp</span>
              </button>
              <button
                onClick={handleSms}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-[var(--color-text)]">SMS</span>
              </button>
              <button
                onClick={handleEmail}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-amber-500 hover:bg-amber-50 transition-colors cursor-pointer text-left col-span-2"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
                <span className="font-medium text-[var(--color-text)]">Email</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4">
          <Button variant="ghost" block onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}
