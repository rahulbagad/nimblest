import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'
type PlanType = 'BASIC' | 'PRO' | 'PREMIUM' | 'ROYAL'

const PLAN_PRICES: Record<string, number> = {
  BASIC: 0,
  PRO: 49900,      // Starter ₹499 in paise
  PREMIUM: 149900, // Premium ₹1,499 in paise
  ROYAL: 399900,   // Royal ₹3,999 in paise
}

function getRazorpay() {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  })
}

export async function POST(req: NextRequest) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { weddingId, planType } = body as { weddingId?: string; planType?: string }

    if (!weddingId || !planType) {
      return NextResponse.json(
        { success: false, message: 'weddingId and planType are required' },
        { status: 400 },
      )
    }

    const amount = PLAN_PRICES[planType]
    if (amount === undefined || amount === 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid or free plan type' },
        { status: 400 },
      )
    }

    const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } })
    if (!wedding || wedding.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    const order = await getRazorpay().orders.create({
      amount,
      currency: 'INR',
      receipt: `wedding_${weddingId}_${Date.now()}`,
      notes: { weddingId, userId, planType },
    })

    await prisma.payment.create({
      data: {
        userId,
        weddingId,
        razorpayOrderId: order.id,
        amount,
        planType: planType as PlanType,
        status: 'CREATED',
      },
    })

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount,
      currency: 'INR',
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
