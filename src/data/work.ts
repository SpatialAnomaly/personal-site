import cards from '@/assets/cardsData.json'
import type { WorkCard } from '@/types/customTypes'

export const workCards = cards as WorkCard[]

export function findWorkCard(slug: string) {
  return workCards.find((card) => card.slug === slug)
}
