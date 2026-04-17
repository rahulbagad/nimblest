import { NextRequest, NextResponse } from 'next/server'
import { generateOTP } from '@/lib/auth'
import { otpStore } from '@/lib/otp-store'

const OTP_EXPIRY_MS = 5 * 60 * 1000

function isValidPhone(phone: string): boolean {
  return /^(\+91[\s-]?\d{10}|\d{10})$/.test(phone.replace(/\s/g, ''))
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { phone } = body as { phone?: string }

    if (!phone || !isValidPhone(phone)) {
      return NextResponse.json(
        { success: false, message: 'Invalid phone number. Use 10 digits or +91XXXXXXXXXX.' },
        { status: 400 },
      )
    }

    const normalised = phone.replace(/[\s-]/g, '')
    const otp = generateOTP()

    otpStore.set(normalised, { otp, expiresAt: Date.now() + OTP_EXPIRY_MS })

    const isDev = process.env.NODE_ENV !== 'production'

    return NextResponse.json({
      success: true,
      message: 'OTP sent',
      ...(isDev && { otp }),
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    )
  }
}
