import { createContext } from 'react'

export const MAX_COMPARE = 3

export interface FavoritesContextValue {
  favoriteIds: string[]
  isFavorite: (apartmentId: string) => boolean
  toggleFavorite: (apartmentId: string) => void
  // Apartments chosen for comparison. The order is the buyer's ranking (1st choice first).
  rankedIds: string[]
  isRanked: (apartmentId: string) => boolean
  toggleRanked: (apartmentId: string) => void
  moveRanked: (apartmentId: string, direction: -1 | 1) => void
  // Simulated submission. Nothing is sent anywhere.
  submittedAt: Date | null
  submit: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
