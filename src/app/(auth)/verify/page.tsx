'use client'

import { Suspense, useState, useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader2, ArrowLeft, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

const OTP_LENGTH = 6
const RESEND_COOLDOWN = 30

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-white lg:text-[var(--color-primary)]" />
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  )
}

function VerifyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const phone = searchParams.get('phone') || ''
  const redirect = searchParams.get('redirect') || '/dashboard'

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const [loading, setLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(RESEND_COOLDOWN)
  const [shake, setShake] = useState(false)
  const [success, setSuccess] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const submitLock = useRef(false)

  useEffect(() => {
    if (!phone) { router.replace('/login'); return }
    inputRefs.current[0]?.focus()
  }, [phone, router])

  useEffect(() => {
    if (resendTimer <= 0) return
    const interval = setInterval(() => setResendTimer((t) => t - 1), 1000)
    return () => clearInterval(interval)
  }, [resendTimer])

  async function submitOtp(digits: string[]) {
    if (submitLock.current) return
    const code = digits.join('')
    if (code.length < OTP_LENGTH) return

    submitLock.current = true
    setLoading(true)
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp: code }),
      })
      const data = await res.json()

      if (!data.success) {
        setShake(true)
        setTimeout(() => setShake(false), 600)
        toast.error(data.message || 'Invalid OTP')
        setOtp(Array(OTP_LENGTH).fill(''))
        setTimeout(() => inputRefs.current[0]?.focus(), 50)
        submitLock.current = false
        return
      }

      setSuccess(true)
      toast.success('Verified!')
      router.push(redirect)
    } catch {
      toast.error('Something went wrong. Please try again.')
      submitLock.current = false
    } finally {
      setLoading(false)
    }
  }

  function handleChange(index: number, value: string) {
    if (!/^\d?$/.test(value)) return
    const next = [...otp]
    next[index] = value
    setOtp(next)
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
    // Auto-submit when all digits filled
    if (value && next.every(Boolean) && next.join('').length === OTP_LENGTH) {
      submitOtp(next)
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return
    const next = Array(OTP_LENGTH).fill('')
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i]
    setOtp(next)
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1)
    inputRefs.current[focusIdx]?.focus()
    if (pasted.length === OTP_LENGTH) submitOtp(next)
  }

  async function handleResend() {
    if (resendTimer > 0) return
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      })
      const data = await res.json()
      if (data.success) {
        toast.success('New OTP sent!')
        if (data.otp) toast(`Dev OTP: ${data.otp}`, { icon: '🔑', duration: 10000 })
        setResendTimer(RESEND_COOLDOWN)
        setOtp(Array(OTP_LENGTH).fill(''))
        submitLock.current = false
        setTimeout(() => inputRefs.current[0]?.focus(), 50)
      } else {
        toast.error(data.message || 'Failed to resend OTP')
      }
    } catch {
      toast.error('Failed to resend OTP')
    }
  }

  const maskedPhone = phone ? phone.slice(0, -4).replace(/\+91/, '+91 ').replace(/\d(?=\d{4})/g, '•') : ''
  const filledCount = otp.filter(Boolean).length

  return (
    <div className="animate-[fadeInScale_0.4s_ease]">
      {/* Card */}
      <div className="bg-white/95 lg:bg-white backdrop-blur-2xl lg:backdrop-blur-none rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] lg:shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 lg:p-10">

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-emerald-600">Phone</span>
          </div>
          <div className="flex-1 h-px bg-[var(--color-primary)]/30 mx-1" />
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">2</span>
            </div>
            <span className="text-xs font-semibold text-[var(--color-primary)]">Verify</span>
          </div>
        </div>

        {/* Back */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors mb-5 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Change number
        </button>

        {/* Header */}
        <div className="mb-7">
          <h1 className="font-[family-name:var(--font-heading)] text-2xl lg:text-3xl font-bold text-[var(--color-text)] mb-1.5">
            Verify your number
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm">
            Enter the 6-digit code sent to{' '}
            <span className="font-semibold text-[var(--color-text)]">{maskedPhone}</span>
          </p>
        </div>

        {/* Bypass hint */}
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 mb-6">
          <span className="text-base">🔑</span>
          <p className="text-xs font-medium text-amber-700">
            Use <span className="font-bold tracking-widest">1 2 3 4 5 6</span> as your OTP for now
          </p>
        </div>

        {/* OTP inputs */}
        <div
          className={`flex justify-between gap-2 mb-6 ${shake ? 'animate-[shake_0.5s_ease]' : ''}`}
        >
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={i === 0 ? handlePaste : undefined}
              onFocus={(e) => e.target.select()}
              disabled={loading || success}
              className={`w-full aspect-square max-w-[52px] text-center text-xl font-bold rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
                success
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-600'
                  : digit
                    ? 'border-[var(--color-primary)]/40 bg-[var(--color-primary)]/[0.04] text-[var(--color-primary)] shadow-[0_0_0_3px_rgba(139,26,26,0.08)]'
                    : 'border-gray-200 bg-[var(--color-cream)]/60 text-[var(--color-text)] focus:border-[var(--color-primary)]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(139,26,26,0.07)]'
              }`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${(filledCount / OTP_LENGTH) * 100}%`,
              background: success ? '#10b981' : 'var(--color-primary)',
            }}
          />
        </div>

        {/* Submit button — shown only when not auto-submitting */}
        {!loading && filledCount < OTP_LENGTH && (
          <button
            onClick={() => submitOtp(otp)}
            disabled={filledCount < OTP_LENGTH}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-[0_4px_16px_rgba(139,26,26,0.25)] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Verify & Continue
          </button>
        )}

        {/* Loading state */}
        {loading && (
          <div className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[var(--color-primary)]/[0.06] text-[var(--color-primary)] font-semibold text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            Verifying...
          </div>
        )}

        {/* Success state */}
        {success && (
          <div className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-emerald-50 text-emerald-600 font-semibold text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Verified! Redirecting...
          </div>
        )}

        {/* Resend */}
        <div className="mt-5 text-center">
          {resendTimer > 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              Resend code in{' '}
              <span className="font-bold text-[var(--color-primary)] tabular-nums">{resendTimer}s</span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Resend OTP
            </button>
          )}
        </div>
      </div>

      {/* Trust strip */}
      <div className="mt-4 text-center text-xs text-white/60 lg:text-[var(--color-text-muted)]">
        🔒 Your number is never shared with anyone
      </div>
    </div>
  )
}
