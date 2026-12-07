import { useState, type ReactNode } from 'react'
import { FavoritesContext, type FavoritesContextValue } from './favorites-context'

// Favourites shared by all screens. Kept in memory only (resets on reload).
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  const value: FavoritesContextValue = {
    favoriteIds,
    isFavorite: (apartmentId) => favoriteIds.includes(apartmentId),
    toggleFavorite: (apartmentId) =>
      setFavoriteIds((ids) =>
        ids.includes(apartmentId) ? ids.filter((id) => id !== apartmentId) : [...ids, apartmentId],
      ),
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
