import { useContext } from 'react'
import { FavoritesContext, type FavoritesContextValue } from './favorites-context'

// Read and change the favourites from any screen or component.
export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider')
  return context
}
