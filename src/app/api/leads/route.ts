import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, email } = body as { name?: string; phone?: string; email?: string }

    if (!name || !phone) {
      return NextResponse.json({ success: false, message: 'Name and phone are required' }, { status: 400 })
    }

    // Store lead as a User record with a note, or simply log it
    // Using a lightweight approach: store in the User table with a placeholder phone
    // If a proper Lead model is added later, swap this out
    await prisma.user.upsert({
      where: { phone },
      create: {
        phone,
        name: name.trim(),
        email: email?.trim() || null,
      },
      update: {
        name: name.trim(),
        email: email?.trim() || null,
      },
    })

    return NextResponse.json({ success: true })
  } catch {
    // Silently succeed even if DB write fails — don't block the user
    return NextResponse.json({ success: true })
  }
}
