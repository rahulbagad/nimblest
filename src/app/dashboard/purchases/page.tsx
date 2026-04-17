'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Loader2,
  CreditCard,
  ExternalLink,
  Receipt,
  IndianRupee,
} from 'lucide-react'
import toast from 'react-hot-toast'

interface Payment {
  id: string
  razorpayOrderId: string | null
  razorpayPaymentId: string | null
  amount: number
  status: string
  planType: string
  createdAt: string
  wedding: {
    id: string
    brideName: string
    groomName: string
    templateId: string
    slug: string
  }
}

const planLabels: Record<string, string> = {
  BASIC: 'Basic',
  PREMIUM: 'Premium',
  ROYAL: 'Royal',
}

export default function PurchasesPage() {
  const router = useRouter()
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/user/purchases')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setPayments(data.payments)
      })
      .catch(() => toast.error('Failed to load purchases'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8">
      <div className="mb-5 md:mb-6">
        <h1 className="font-[family-name:var(--font-heading)] text-xl md:text-3xl font-bold text-[var(--color-text)]">
          Purchase History
        </h1>
        <p className="text-xs md:text-sm text-[var(--color-text-muted)] mt-1">
          {payments.length} transaction{payments.length !== 1 ? 's' : ''}
        </p>
      </div>

      {payments.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--color-primary)]/[0.06] flex items-center justify-center mb-4">
            <Receipt className="w-8 h-8 text-[var(--color-primary)]/60" />
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-text)] mb-2">
            No purchases yet
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mb-6 max-w-sm mx-auto">
            When you upgrade an invitation to a premium plan, your payment history will appear here.
          </p>
          <button
            onClick={() => router.push('/dashboard/templates')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] shadow-sm transition-all cursor-pointer"
          >
            Browse Templates
          </button>
        </div>
      ) : (
        <div className="max-w-3xl space-y-3">
          {payments.map((payment) => (
            <PaymentCard key={payment.id} payment={payment} router={router} />
          ))}
        </div>
      )}
    </div>
  )
}

function PaymentCard({ payment, router }: { payment: Payment; router: ReturnType<typeof useRouter> }) {
  const date = new Date(payment.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  const statusStyles: Record<string, string> = {
    PAID: 'bg-emerald-50 text-emerald-700',
    CREATED: 'bg-amber-50 text-amber-700',
    FAILED: 'bg-red-50 text-red-600',
  }

  return (
    <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-4 md:p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 md:gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-gold)]/10 flex items-center justify-center shrink-0">
            <CreditCard className="w-4 h-4 md:w-5 md:h-5 text-[var(--color-primary)]" />
          </div>
          <div>
            <p className="font-semibold text-sm text-[var(--color-text)]">
              {payment.wedding.groomName} & {payment.wedding.brideName}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              {planLabels[payment.planType] || payment.planType} Plan &middot; {date}
            </p>
            {payment.razorpayPaymentId && (
              <p className="text-xs text-[var(--color-text-muted)]/60 mt-0.5 font-mono">
                #{payment.razorpayPaymentId}
              </p>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="font-bold text-sm text-[var(--color-text)] flex items-center gap-0.5 justify-end">
            <IndianRupee className="w-3.5 h-3.5" />
            {(payment.amount / 100).toLocaleString('en-IN')}
          </p>
          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${
            statusStyles[payment.status] || 'bg-gray-100 text-gray-600'
          }`}>
            {payment.status === 'PAID' ? 'Paid' : payment.status === 'CREATED' ? 'Pending' : payment.status}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-black/[0.04] flex items-center gap-2">
        <button
          onClick={() => router.push(`/dashboard/${payment.wedding.id}/edit`)}
          className="text-xs font-medium text-[var(--color-primary)] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <ExternalLink className="w-3 h-3" />
          Open Invitation
        </button>
      </div>
    </div>
  )
}
