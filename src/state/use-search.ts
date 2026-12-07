import { useContext } from 'react'
import { SearchContext, type SearchContextValue } from './search-context'

export function useSearch(): SearchContextValue {
  const context = useContext(SearchContext)
  if (!context) throw new Error('useSearch must be used inside SearchProvider')
  return context
}
