export interface WeddingData {
  brideName: string
  groomName: string
  tagline?: string
  couplePhotoUrl?: string
  storyText?: string
  weddingDate?: string
  events: EventData[]
  photos: PhotoData[]
  venue?: {
    name: string
    address: string
    mapsLink?: string
    phone?: string
  }
  slug?: string
}

export interface EventData {
  id: string
  name: string
  eventDate: string
  eventTime: string
  venueName: string
  venueAddress: string
  mapsLink?: string
  description?: string
  dressCode?: string
}

export interface PhotoData {
  id: string
  url: string
  caption?: string
}
