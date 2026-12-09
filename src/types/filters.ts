import type { Outdoor, ViewType } from './apartment'

export type PriceRange = 'under4500k' | 'from4500kTo6000k' | 'from6000kTo7500k' | 'over7500k'

// Living room direction, grouped into four so the filter stays short.
export type FacingGroup = 'south' | 'west' | 'east' | 'north'

// Minimum filters: 0 = all, one choice. List filters: empty = all, several choices.
export interface Filters {
  priceRanges: PriceRange[]
  minBedrooms: number
  minSunHours: number // direct sun in the living room on a day in June
  minAreaM2: number
  floors: number[]
  views: ViewType[]
  outdoors: Exclude<Outdoor, 'none'>[]
  minBathrooms: number
  facings: FacingGroup[]
}

export const emptyFilters: Filters = {
  priceRanges: [],
  minBedrooms: 0,
  minSunHours: 0,
  minAreaM2: 0,
  floors: [],
  views: [],
  outdoors: [],
  minBathrooms: 0,
  facings: [],
}
