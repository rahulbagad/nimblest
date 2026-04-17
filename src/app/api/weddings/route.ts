import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUserId } from '@/lib/auth'

function generateSlug(bride: string, groom: string): string {
  const base = `${bride}-weds-${groom}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  const suffix = Math.random().toString(36).substring(2, 8)
  return `${base}-${suffix}`
}

export async function GET(req: NextRequest) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const weddings = await prisma.wedding.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { events: true, _count: { select: { guests: true } } },
    })

    return NextResponse.json({ success: true, weddings })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = getAuthUserId(req)
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { templateId, brideName, groomName } = body as {
      templateId?: string
      brideName?: string
      groomName?: string
    }

    if (!templateId || !brideName || !groomName) {
      return NextResponse.json(
        { success: false, message: 'templateId, brideName, and groomName are required' },
        { status: 400 },
      )
    }

    const slug = generateSlug(brideName, groomName)

    const wedding = await prisma.wedding.create({
      data: {
        userId,
        slug,
        templateId,
        brideName,
        groomName,
        templateData: '{}',
      },
    })

    return NextResponse.json({ success: true, wedding }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 })
  }
}
