import { createContext } from 'react'

export interface FavoritesContextValue {
  favoriteIds: string[]
  isFavorite: (apartmentId: string) => boolean
  toggleFavorite: (apartmentId: string) => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
