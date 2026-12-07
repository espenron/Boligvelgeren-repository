export interface Filters {
  bedrooms: number | null // null = all
  bathrooms: number | null
  minAreaM2: number
  floor: number | null
  minSunHours: number
}

export const emptyFilters: Filters = {
  bedrooms: null,
  bathrooms: null,
  minAreaM2: 0,
  floor: null,
  minSunHours: 0,
}
