import type { Outdoor, ViewType } from './apartment'

// A from–to filter the user types in, like on Finn. null = no limit on that side.
export interface NumberRange {
  min: number | null
  max: number | null
}

const noLimit: NumberRange = { min: null, max: null }

// Living room direction, grouped into four so the filter stays short.
export type FacingGroup = 'south' | 'west' | 'east' | 'north'

// Ranges: typed from–to. Minimum filters: 0 = all, one choice. List filters: empty = all, several choices.
export interface Filters {
  priceNok: NumberRange
  minBedrooms: number
  minSunHours: number // direct sun in the living room on a day in June
  areaM2: NumberRange
  floors: number[]
  views: ViewType[]
  outdoors: Exclude<Outdoor, 'none'>[]
  minBathrooms: number
  facings: FacingGroup[]
}

export const emptyFilters: Filters = {
  priceNok: noLimit,
  minBedrooms: 0,
  minSunHours: 0,
  areaM2: noLimit,
  floors: [],
  views: [],
  outdoors: [],
  minBathrooms: 0,
  facings: [],
}
