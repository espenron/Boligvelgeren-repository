import type { Apartment } from '../types/apartment'

export type SortOption = 'priceLowHigh' | 'areaLowHigh' | 'mostSun'

export const sortOptionLabels: Record<SortOption, string> = {
  priceLowHigh: 'Pris: lav til høy',
  areaLowHigh: 'Areal: lav til høy',
  mostSun: 'Soltimer: flest først',
}

export function sortApartments(apartments: Apartment[], option: SortOption): Apartment[] {
  const sorted = [...apartments]
  if (option === 'priceLowHigh') sorted.sort((a, b) => a.priceNok - b.priceNok)
  if (option === 'areaLowHigh') sorted.sort((a, b) => a.areaM2 - b.areaM2)
  // Equal sun: cheapest first (as in the Figma sort sheet).
  if (option === 'mostSun') sorted.sort((a, b) => b.sunHoursJune - a.sunHoursJune || a.priceNok - b.priceNok)
  return sorted
}
