import { NextRequest, NextResponse } from 'next/server'
import { createToken, TOKEN_COOKIE } from '@/lib/auth'
import { otpStore } from '@/lib/otp-store'
import crypto from 'crypto'

function phoneToDevId(phone: string): string {
  return crypto.createHash('sha256').update(phone).digest('hex').slice(0, 24)
}

async function getOrCreateUser(normalised: string) {
  try {
    const { prisma } = await import('@/lib/prisma')
    const user = await prisma.user.upsert({
      where: { phone: normalised },
      update: {},
      create: { phone: normalised },
    })
    return { id: user.id, phone: user.phone, name: user.name }
  } catch {
    const devId = phoneToDevId(normalised)
    return { id: devId, phone: normalised, name: null }
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { phone, otp } = body as { phone?: string; otp?: string }

    if (!phone || !otp) {
      return NextResponse.json(
        { success: false, message: 'Phone and OTP are required' },
        { status: 400 },
      )
    }

    const normalised = phone.replace(/[\s-]/g, '')

    // '123456' is the hardcoded bypass OTP until a real SMS provider is wired up
    const BYPASS_OTP = process.env.BYPASS_OTP || '123456'
    const isBypass = otp === BYPASS_OTP

    if (!isBypass) {
      const entry = otpStore.get(normalised)

      if (!entry) {
        return NextResponse.json(
          { success: false, message: 'OTP not found. Please request a new one.' },
          { status: 400 },
        )
      }

      if (Date.now() > entry.expiresAt) {
        otpStore.delete(normalised)
        return NextResponse.json(
          { success: false, message: 'OTP expired. Please request a new one.' },
          { status: 400 },
        )
      }

      if (entry.otp !== otp) {
        return NextResponse.json(
          { success: false, message: 'Invalid OTP' },
          { status: 400 },
        )
      }

      otpStore.delete(normalised)
    }

    const user = await getOrCreateUser(normalised)
    const token = createToken(user.id)

    const res = NextResponse.json({
      success: true,
      user,
    })

    res.cookies.set(TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60,
    })

    return res
  } catch {
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    )
  }
}
