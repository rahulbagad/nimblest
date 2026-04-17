export interface TemplateConfig {
  id: string
  name: string
  description: string
  category: 'wedding' | 'birthday' | 'anniversary' | 'engagement' | 'other'
  colors: string[]
  badge?: string
  previewComponent: string
}

export const templates: TemplateConfig[] = [
  {
    id: 'royal-rajwada',
    name: 'Royal Rajwada',
    description: 'Majestic palace-inspired design with gold accents',
    category: 'wedding',
    colors: ['#8B1A1A', '#D4AF37', '#FFF8DC'],
    badge: 'Popular',
    previewComponent: 'RoyalRajwada',
  },
  {
    id: 'golden-anniversary',
    name: 'Silver Jubilee',
    description: 'Timeless silver-themed design for 25th anniversaries',
    category: 'anniversary',
    colors: ['#C0C0C0', '#4A4A4A', '#FFFFFF'],
    badge: 'Elegant',
    previewComponent: 'GoldenAnniversary',
  },
]

export function getTemplate(id: string): TemplateConfig | undefined {
  return templates.find((t) => t.id === id)
}
