import type { Apartment } from '../types/apartment'

export type SortOption = 'mostSun' | 'priceLowHigh' | 'areaLowHigh'

export const sortOptionLabels: Record<SortOption, string> = {
  mostSun: 'Flest soltimer',
  priceLowHigh: 'Pris: lav til høy',
  areaLowHigh: 'Areal: lite til stort',
}

export function sortApartments(apartments: Apartment[], option: SortOption): Apartment[] {
  const sorted = [...apartments]
  if (option === 'mostSun') sorted.sort((a, b) => b.sunHoursJune - a.sunHoursJune)
  if (option === 'priceLowHigh') sorted.sort((a, b) => a.priceNok - b.priceNok)
  if (option === 'areaLowHigh') sorted.sort((a, b) => a.areaM2 - b.areaM2)
  return sorted
}
