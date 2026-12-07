import { useState, type ReactNode } from 'react'
import { FavoritesContext, MAX_COMPARE, type FavoritesContextValue } from './favorites-context'

// Favourites and ranking shared by all screens. Kept in memory only (resets on reload).
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [rankedIds, setRankedIds] = useState<string[]>([])
  const [submittedAt, setSubmittedAt] = useState<Date | null>(null)

  const value: FavoritesContextValue = {
    favoriteIds,
    isFavorite: (id) => favoriteIds.includes(id),
    toggleFavorite: (id) => {
      setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
      setRankedIds((ids) => ids.filter((x) => x !== id))
    },
    rankedIds,
    isRanked: (id) => rankedIds.includes(id),
    toggleRanked: (id) =>
      setRankedIds((ids) =>
        ids.includes(id) ? ids.filter((x) => x !== id) : ids.length < MAX_COMPARE ? [...ids, id] : ids,
      ),
    moveRanked: (id, direction) =>
      setRankedIds((ids) => {
        const from = ids.indexOf(id)
        const to = from + direction
        if (from < 0 || to < 0 || to >= ids.length) return ids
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
