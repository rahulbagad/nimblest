'use client'

import { Suspense, useState, FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader2, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-white lg:text-[var(--color-primary)]" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || ''

  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 10)
    if (digits.length <= 5) return digits
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const cleaned = phone.replace(/\s/g, '')
    if (cleaned.length < 10) {
      toast.error('Please enter a valid 10-digit number')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: `+91${cleaned}` }),
      })
      const data = await res.json()

      if (!data.success) {
        toast.error(data.message || 'Failed to send OTP')
        return
      }

      if (data.otp) {
        toast(`Dev OTP: ${data.otp}`, { icon: '🔑', duration: 10000 })
      }

      const params = new URLSearchParams({ phone: `+91${cleaned}` })
      if (redirect) params.set('redirect', redirect)
      router.push(`/verify?${params.toString()}`)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const isReady = phone.replace(/\s/g, '').length === 10

  return (
    <div className="animate-[fadeInScale_0.4s_ease]">
      {/* Card */}
      <div className="bg-white/95 lg:bg-white backdrop-blur-2xl lg:backdrop-blur-none rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] lg:shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 lg:p-10">

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">1</span>
            </div>
            <span className="text-xs font-semibold text-[var(--color-primary)]">Phone</span>
          </div>
          <div className="flex-1 h-px bg-gray-200 mx-1" />
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-[10px] font-bold">2</span>
            </div>
            <span className="text-xs font-medium text-gray-400">Verify</span>
          </div>
        </div>

        {/* Header */}
        <div className="mb-7">
          <h1 className="font-[family-name:var(--font-heading)] text-2xl lg:text-3xl font-bold text-[var(--color-text)] mb-1.5">
            Sign in to Nimantran
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm">
            Enter your mobile number to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-[var(--color-text)] mb-2">
              Mobile Number
            </label>
            <div className="flex items-stretch rounded-2xl border-2 border-gray-100 bg-[var(--color-cream)]/50 focus-within:border-[var(--color-primary)]/50 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(139,26,26,0.06)] transition-all duration-300 overflow-hidden">
              {/* Country code */}
              <div className="flex items-center gap-2 px-4 border-r-2 border-gray-100 shrink-0 bg-gray-50/50">
                <span className="text-base">🇮🇳</span>
                <span className="text-sm font-bold text-[var(--color-text)]">+91</span>
              </div>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                placeholder="98765 43210"
                className="flex-1 px-4 py-4 bg-transparent text-[var(--color-text)] placeholder:text-gray-400 focus:outline-none text-base font-medium"
                disabled={loading}
                autoFocus
                autoComplete="tel"
              />
              {isReady && (
                <div className="flex items-center pr-4">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mt-2 ml-1">
              We&apos;ll send a 6-digit code to verify
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !isReady}
            className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl font-semibold text-sm text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-[0_4px_16px_rgba(139,26,26,0.3)] hover:shadow-[0_6px_24px_rgba(139,26,26,0.4)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending OTP...
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
          By continuing, you agree to our{' '}
          <a href="#" className="text-[var(--color-primary)] hover:underline font-medium">Terms</a>
          {' & '}
          <a href="#" className="text-[var(--color-primary)] hover:underline font-medium">Privacy Policy</a>
        </p>
      </div>

      {/* Trust strip */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-white/60 lg:text-[var(--color-text-muted)]">
        <span className="flex items-center gap-1">🔒 Secure login</span>
        <span className="w-px h-3 bg-white/20 lg:bg-gray-300" />
        <span className="flex items-center gap-1">📵 No spam calls</span>
        <span className="w-px h-3 bg-white/20 lg:bg-gray-300" />
        <span className="flex items-center gap-1">✅ Free to start</span>
      </div>
    </div>
  )
}
