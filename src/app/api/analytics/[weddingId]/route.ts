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

    const analytics = await prisma.analytics.findMany({
      where: { weddingId },
      orderBy: { createdAt: 'desc' },
    })

    const totalViews = analytics.filter((a) => a.eventType === 'page_view').length
    const uniqueReferrers = [...new Set(analytics.map((a) => a.referrer).filter(Boolean))]

    return NextResponse.json({
      success: true,
      totalViews,
      uniqueReferrers,
      events: analytics,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const { weddingId } = await context.params

    const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } })
    if (!wedding) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    const body = await req.json()
    const { eventType, referrer, userAgent } = body as {
      eventType?: string
      referrer?: string
      userAgent?: string
    }

    if (!eventType) {
      return NextResponse.json({ success: false, message: 'eventType is required' }, { status: 400 })
    }

    const record = await prisma.analytics.create({
      data: {
        weddingId,
        eventType,
        referrer: referrer ?? null,
        userAgent: userAgent ?? null,
      },
    })

    return NextResponse.json({ success: true, analytics: record }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
