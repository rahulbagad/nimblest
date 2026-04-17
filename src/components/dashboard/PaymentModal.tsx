'use client'

import { useState, useCallback } from 'react'
import { X, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'

export type PlanType = 'PRO' | 'PREMIUM' | 'ROYAL'

interface PaymentModalProps {
  weddingId: string
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const PLANS: { type: PlanType; name: string; price: number; displayPrice: string; features: string[] }[] = [
  { type: 'PRO', name: 'Starter', price: 499, displayPrice: '₹499', features: ['1 premium template', 'Up to 100 guests', 'RSVP tracking', '30-day active link'] },
  { type: 'PREMIUM', name: 'Premium', price: 1499, displayPrice: '₹1,499', features: ['All premium templates', 'Up to 500 guests', 'RSVP + guest list', '90-day active link'] },
  { type: 'ROYAL', name: 'Royal', price: 3999, displayPrice: '₹3,999', features: ['All templates + exclusive designs', 'Unlimited guests', 'Custom domain', '1-year active link'] },
]

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
}

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  order_id: string
  name: string
  description?: string
  handler: (response: RazorpayResponse) => void
  prefill?: { name?: string; email?: string; contact?: string }
  theme?: { color?: string }
}

interface RazorpayResponse {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

interface RazorpayInstance {
  open: () => void
  on: (event: string, handler: () => void) => void
}

export function PaymentModal({ weddingId, isOpen, onClose, onSuccess }: PaymentModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('PREMIUM')
  const [loading, setLoading] = useState(false)
  const [verifying, setVerifying] = useState(false)

  const handlePayNow = useCallback(async () => {
    if (!weddingId) return
    setLoading(true)
    try {
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weddingId, planType: selectedPlan }),
      })
      const data = await res.json()

      if (!data.success) {
        toast.error(data.message || 'Failed to create order')
        return
      }

      const rzpLoaded = await loadRazorpay()
      if (!rzpLoaded) {
        toast.error('Payment gateway failed to load')
        return
      }

      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
      if (!keyId) {
        toast.error('Payment configuration error')
        return
      }

      const razorpay = new window.Razorpay({
        key: keyId,
        amount: data.amount,
        currency: data.currency || 'INR',
        order_id: data.orderId,
        name: 'Nimantran',
        description: `${PLANS.find((p) => p.type === selectedPlan)?.name} Plan`,
        handler: async (response: RazorpayResponse) => {
          setVerifying(true)
          try {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            })
            const verifyData = await verifyRes.json()

            if (verifyData.success) {
              toast.success('Payment successful!')
              onSuccess()
              onClose()
            } else {
              toast.error(verifyData.message || 'Payment verification failed')
            }
          } catch {
            toast.error('Payment verification failed')
          } finally {
            setVerifying(false)
          }
        },
      })

      razorpay.open()
    } catch {
      toast.error('Failed to initiate payment')
    } finally {
      setLoading(false)
    }
  }, [weddingId, selectedPlan, onSuccess, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-text)]">
            Choose Your Plan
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
          {PLANS.map((plan) => (
            <button
              key={plan.type}
              onClick={() => setSelectedPlan(plan.type)}
              className={`w-full text-left rounded-xl border-2 p-4 transition-all ${
                selectedPlan === plan.type
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                      selectedPlan === plan.type ? 'border-[var(--color-primary)] bg-[var(--color-primary)]' : 'border-gray-300'
                    }`}
                  >
                    {selectedPlan === plan.type && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--color-text)]">{plan.name}</div>
                    <div className="text-sm text-[var(--color-text-muted)]">{plan.features[0]}</div>
                  </div>
                </div>
                <div className="text-lg font-bold text-[var(--color-primary)]">{plan.displayPrice}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handlePayNow} disabled={loading || verifying}>
            {(loading || verifying) && <Loader2 className="w-4 h-4 animate-spin" />}
            {verifying ? 'Verifying...' : loading ? 'Processing...' : 'Pay Now'}
          </Button>
        </div>
      </div>
    </div>
  )
}
