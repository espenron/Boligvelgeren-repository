import { useState, type ReactNode } from 'react'
import { FavoritesContext, MAX_FAVORITES, type FavoritesContextValue } from './favorites-context'

// Favourites and their ranking, shared by all screens. Kept in memory only (resets on reload).
// One list: the order of favoriteIds is the ranking, so there is no separate "choose to compare" step.
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null)

  const value: FavoritesContextValue = {
    favoriteIds,
    isFavorite: (id) => favoriteIds.includes(id),
    canAddFavorite: favoriteIds.length < MAX_FAVORITES,
    toggleFavorite: (id) =>
      setFavoriteIds((ids) =>
        ids.includes(id) ? ids.filter((x) => x !== id) : ids.length < MAX_FAVORITES ? [...ids, id] : ids,
      ),
    rankedIds: favoriteIds,
    moveRankedTo: (id, to) =>
      setFavoriteIds((ids) => {
        const from = ids.indexOf(id)
        if (from < 0 || to < 0 || to >= ids.length || to === from) return ids
        const next = [...ids]
        next.splice(from, 1)
        next.splice(to, 0, id)
        return next
      }),
    submittedAt,
    submit: () => setSubmittedAt(new Date()),
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
