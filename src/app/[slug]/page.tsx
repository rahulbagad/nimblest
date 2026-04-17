import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import { getTemplateComponent } from '@/templates'
import type { WeddingData } from '@/templates/types'
import type { Metadata } from 'next'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  const wedding = await prisma.wedding.findFirst({
    where: {
      slug,
      status: 'PUBLISHED',
    },
    select: {
      brideName: true,
      groomName: true,
      tagline: true,
      couplePhotoUrl: true,
    },
  })

  if (!wedding) {
    return {
      title: 'Wedding Invitation',
      description: "You're invited to our wedding celebration!",
    }
  }

  const title = `${wedding.brideName} & ${wedding.groomName} — Wedding Invitation`
  const description =
    wedding.tagline || "You're invited to our wedding celebration!"
  const ogImage =
    wedding.couplePhotoUrl ||
    `https://placehold.co/1200x630/8B1A1A/FFF8DC/png?text=${encodeURIComponent(`${wedding.brideName}+%26+${wedding.groomName}`)}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${wedding.brideName} & ${wedding.groomName} Wedding`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

function transformToWeddingData(
  wedding: Awaited<ReturnType<typeof fetchWedding>>
): WeddingData {
  if (!wedding) throw new Error('Wedding not found')

  const firstEvent = wedding.events[0]
  const weddingDate = firstEvent
    ? new Date(firstEvent.eventDate).toISOString()
    : undefined

  const venue =
    firstEvent && (firstEvent.venueName || firstEvent.venueAddress)
      ? {
          name: firstEvent.venueName,
          address: firstEvent.venueAddress,
          mapsLink: firstEvent.mapsLink ?? undefined,
        }
      : undefined

  return {
    brideName: wedding.brideName,
    groomName: wedding.groomName,
    tagline: wedding.tagline ?? undefined,
    couplePhotoUrl: wedding.couplePhotoUrl ?? undefined,
    storyText: wedding.storyText ?? undefined,
    weddingDate,
    slug: wedding.slug,
    events: wedding.events.map(
      (e: {
        id: string
        name: string
        eventDate: Date
        eventTime: string
        venueName: string
        venueAddress: string
        mapsLink: string | null
        description: string | null
        dressCode: string | null
      }) => ({
        id: e.id,
        name: e.name,
        eventDate: new Date(e.eventDate).toISOString(),
        eventTime: e.eventTime,
        venueName: e.venueName,
        venueAddress: e.venueAddress,
        mapsLink: e.mapsLink ?? undefined,
        description: e.description ?? undefined,
        dressCode: e.dressCode ?? undefined,
      })
    ),
    photos: wedding.photos.map(
      (p: { id: string; url: string; caption: string | null }) => ({
        id: p.id,
        url: p.url,
        caption: p.caption ?? undefined,
      })
    ),
    venue,
  }
}

async function fetchWedding(slug: string) {
  return prisma.wedding.findFirst({
    where: {
      slug,
      status: 'PUBLISHED',
    },
    include: {
      events: { orderBy: { sortOrder: 'asc' } },
      photos: { orderBy: { sortOrder: 'asc' } },
    },
  })
}

export default async function WeddingPage({ params }: PageProps) {
  const { slug } = await params
  const wedding = await fetchWedding(slug)

  if (!wedding) {
    notFound()
  }

  // Track page view analytics (non-blocking)
  const headersList = await headers()
  const referrer = headersList.get('referer') ?? undefined
  const userAgent = headersList.get('user-agent') ?? undefined

  void prisma.analytics
    .create({
      data: {
        weddingId: wedding.id,
        eventType: 'page_view',
        referrer: referrer || null,
        userAgent: userAgent || null,
      },
    })
    .catch(() => {})

  const weddingData = transformToWeddingData(wedding)
  const TemplateComponent = getTemplateComponent(wedding.templateId)

  return (
    <TemplateComponent
      data={weddingData}
      weddingId={wedding.id}
    />
  )
}
