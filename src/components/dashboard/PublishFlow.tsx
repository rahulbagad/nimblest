'use client'

import { useState } from 'react'
import { Loader2, Share2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PaymentModal } from './PaymentModal'
import { ShareModal } from './ShareModal'
import toast from 'react-hot-toast'

type WeddingStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
type PlanType = 'BASIC' | 'PRO' | 'PREMIUM' | 'ROYAL'

interface Wedding {
  id: string
  slug: string
  status: WeddingStatus
  planType: PlanType
  brideName: string
  groomName: string
}

interface PublishFlowProps {
  wedding: Wedding
  onPublishSuccess?: () => void
  /** Compact mode for use in headers - shows only action buttons */
  compact?: boolean
}

export function PublishFlow({ wedding, onPublishSuccess, compact }: PublishFlowProps) {
  const [loading, setLoading] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [publishedWedding, setPublishedWedding] = useState<Wedding | null>(null)

  const isPaidPlan = wedding.planType !== 'BASIC'
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''

  const handlePublish = async () => {
    if (wedding.status === 'PUBLISHED') {
      setShowShareModal(true)
      return
    }

    if (isPaidPlan) {
      setShowPaymentModal(true)
      return
    }

    await doPublish()
  }

  const doPublish = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/weddings/${wedding.id}/publish`, { method: 'POST' })
      const data = await res.json()

      if (data.success) {
        setPublishedWedding(data.wedding)
        toast.success('Invitation published!')
        setShowShareModal(true)
        onPublishSuccess?.()
      } else {
        if (res.status === 402) {
          setShowPaymentModal(true)
        } else {
          toast.error(data.message || 'Failed to publish')
        }
      }
    } catch {
      toast.error('Failed to publish')
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false)
    doPublish()
  }

  const weddingToShare = publishedWedding || wedding

  if (compact) {
    return (
      <>
        <div className="flex items-center gap-2">
          {wedding.status === 'PUBLISHED' ? (
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 hover:border-emerald-500 hover:text-emerald-600 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          ) : (
            <button
              onClick={handlePublish}
              disabled={loading}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-md transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Publish
            </button>
          )}
        </div>
        <PaymentModal
          weddingId={wedding.id}
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
        <ShareModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          publicUrl={weddingToShare.slug ? `${baseUrl}/${weddingToShare.slug}` : ''}
          title={`${wedding.groomName} weds ${wedding.brideName}`}
        />
      </>
    )
  }

  return (
    <>
      <div className="space-y-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-[var(--color-text-muted)] mb-1">Status</p>
          <p className="font-semibold text-[var(--color-text)] capitalize">{wedding.status.toLowerCase()}</p>
        </div>

        {wedding.status === 'PUBLISHED' ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-emerald-700 mb-3">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Your invitation is live!</span>
            </div>
            <p className="text-sm text-emerald-600 mb-4">
              Share it with your guests via WhatsApp, SMS, or email.
            </p>
            <Button onClick={() => setShowShareModal(true)} className="w-full sm:w-auto">
              <Share2 className="w-4 h-4" />
              Share Invitation
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            <Button
              onClick={handlePublish}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Publish
            </Button>
            {isPaidPlan && (
              <p className="text-xs text-[var(--color-text-muted)]">
                A paid plan requires payment before publishing. You will be redirected to secure payment.
              </p>
            )}
          </div>
        )}
      </div>

      <PaymentModal
        weddingId={wedding.id}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />

      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        publicUrl={weddingToShare.slug ? `${baseUrl}/${weddingToShare.slug}` : ''}
        title={`${wedding.groomName} weds ${wedding.brideName}`}
      />
    </>
  )
}
