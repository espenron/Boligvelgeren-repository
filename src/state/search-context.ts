import { createContext } from 'react'
import type { SortOption } from '../lib/sort'
import type { Filters } from '../types/filters'

export interface SearchContextValue {
  filters: Filters
  setFilters: (filters: Filters) => void
  sortOption: SortOption
  setSortOption: (option: SortOption) => void
}

export const SearchContext = createContext<SearchContextValue | null>(null)
