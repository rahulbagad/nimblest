import { RoyalRajwada } from "./royal-rajwada"
import { GoldenAnniversary } from "./golden-anniversary"
import type { WeddingData } from "./types"

export const templateComponents: Record<string, React.ComponentType<{ data: WeddingData; weddingId?: string }>> = {
  "royal-rajwada": RoyalRajwada,
  "golden-anniversary": GoldenAnniversary,
}

export function getTemplateComponent(templateId: string) {
  return templateComponents[templateId] || RoyalRajwada
}

export type { WeddingData } from "./types"
export type { EventData, PhotoData } from "./types"
