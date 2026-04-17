import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'

type RouteContext = { params: Promise<{ weddingId: string }> }

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const { weddingId } = await context.params

    const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } })
    if (!wedding || wedding.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    const guests = await prisma.guest.findMany({
      where: { weddingId },
      orderBy: { respondedAt: 'desc' },
    })

    return NextResponse.json({ success: true, guests })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const { weddingId } = await context.params

    const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } })
    if (!wedding || wedding.status !== 'PUBLISHED') {
      return NextResponse.json({ success: false, message: 'Wedding not found or not published' }, { status: 404 })
    }

    const body = await req.json()
    const { name, phone, status, guestCount, dietPref, message, events } = body as {
      name?: string
      phone?: string
      status?: 'CONFIRMED' | 'DECLINED'
      guestCount?: number
      dietPref?: string
      message?: string
      events?: string[]
    }

    if (!name) {
      return NextResponse.json({ success: false, message: 'Name is required' }, { status: 400 })
    }

    const guest = await prisma.guest.create({
      data: {
        weddingId,
        name,
        phone: phone ?? null,
        status: status ?? 'CONFIRMED',
        guestCount: guestCount ?? 1,
        dietPref: dietPref ?? null,
        message: message ?? null,
        events: events ? (Array.isArray(events) ? events.join(',') : events) : null,
        respondedAt: new Date(),
      },
    })

    return NextResponse.json({ success: true, guest }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
