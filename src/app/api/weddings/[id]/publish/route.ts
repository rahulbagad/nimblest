import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'

type RouteContext = { params: Promise<{ id: string }> }

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await context.params

    const wedding = await prisma.wedding.findUnique({
      where: { id },
      include: { payments: { where: { status: 'PAID' }, take: 1 } },
    })

    if (!wedding || wedding.userId !== userId) {
      return NextResponse.json({ success: false, message: 'Wedding not found' }, { status: 404 })
    }

    if (wedding.planType !== 'BASIC' && wedding.payments.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Payment required before publishing' },
        { status: 402 },
      )
    }

    let slug = wedding.slug
    if (!slug) {
      const base = `${wedding.brideName}-weds-${wedding.groomName}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      slug = `${base}-${Math.random().toString(36).substring(2, 8)}`
    }

    const published = await prisma.wedding.update({
      where: { id },
      data: { status: 'PUBLISHED', slug, publishedAt: new Date() },
    })

    return NextResponse.json({ success: true, wedding: published })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
