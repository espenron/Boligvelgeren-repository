import { useState, type ReactNode } from 'react'
import type { SortOption } from '../lib/sort'
import { emptyFilters, type Filters } from '../types/filters'
import { SearchContext } from './search-context'

// Filters and sorting for the apartment list, shared by the list and the filter screen.
export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [sortOption, setSortOption] = useState<SortOption>('priceLowHigh')

  return (
    <SearchContext.Provider value={{ filters, setFilters, sortOption, setSortOption }}>
      {children}
    </SearchContext.Provider>
  )
}
