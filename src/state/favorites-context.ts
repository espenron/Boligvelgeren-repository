import { createContext } from 'react'

// The buyer compares and ranks all favourites, so there is a cap.
export const MAX_FAVORITES = 3
export const MIN_TO_RANK = 2

export interface FavoritesContextValue {
  favoriteIds: string[]
  isFavorite: (apartmentId: string) => boolean
  canAddFavorite: boolean // false when MAX_FAVORITES is reached
  toggleFavorite: (apartmentId: string) => void
  // The favourites in the buyer's order (1st choice first). Same apartments as favoriteIds.
  rankedIds: string[]
  moveRankedTo: (apartmentId: string, index: number) => void // drag to a new place in the list
  // Simulated submission. Nothing is sent anywhere.
  submittedAt: Date | null
  submit: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
