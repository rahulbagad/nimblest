import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'

type RouteContext = { params: Promise<{ id: string }> }

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await context.params

    const wedding = await prisma.wedding.findUnique({
      where: { id },
      include: { events: { orderBy: { sortOrder: 'asc' } }, photos: { orderBy: { sortOrder: 'asc' } }, guests: true },
    })

    if (!wedding || wedding.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true, wedding })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await context.params

    const existing = await prisma.wedding.findUnique({ where: { id } })
    if (!existing || existing.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    const body = await req.json()
    const { events, ...weddingData } = body as Record<string, unknown> & { events?: Array<Record<string, unknown>> }

    const wedding = await prisma.wedding.update({
      where: { id },
      data: weddingData,
    })

    if (events && Array.isArray(events)) {
      await prisma.event.deleteMany({ where: { weddingId: id } })
      await prisma.event.createMany({
        data: events.map((e, i) => ({
          weddingId: id,
          name: e.name as string,
          eventDate: new Date(e.eventDate as string),
          eventTime: e.eventTime as string,
          venueName: e.venueName as string,
          venueAddress: e.venueAddress as string,
          mapsLink: (e.mapsLink as string) ?? null,
          description: (e.description as string) ?? null,
          dressCode: (e.dressCode as string) ?? null,
          sortOrder: i,
        })),
      })
    }

    const updated = await prisma.wedding.findUnique({
      where: { id },
      include: { events: { orderBy: { sortOrder: 'asc' } } },
    })

    return NextResponse.json({ success: true, wedding: updated })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await context.params

    const existing = await prisma.wedding.findUnique({ where: { id } })
    if (!existing || existing.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    await prisma.wedding.delete({ where: { id } })

    return NextResponse.json({ success: true, message: 'Wedding deleted' })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
