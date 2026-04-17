import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body as {
      razorpay_order_id?: string
      razorpay_payment_id?: string
      razorpay_signature?: string
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: 'Missing payment verification fields' },
        { status: 400 },
      )
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: 'Invalid payment signature' },
        { status: 400 },
      )
    }

    const payment = await prisma.payment.findFirst({
      where: { razorpayOrderId: razorpay_order_id, userId },
    })

    if (!payment) {
      return NextResponse.json({ success: false, message: 'Payment record not found' }, { status: 404 })
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: { razorpayPaymentId: razorpay_payment_id, status: 'PAID' },
    })

    await prisma.wedding.update({
      where: { id: payment.weddingId },
      data: { planType: payment.planType },
    })

    return NextResponse.json({ success: true, message: 'Payment verified' })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
