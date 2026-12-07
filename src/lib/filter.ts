import type { Apartment } from '../types/apartment'
import type { Filters } from '../types/filters'

export function filterApartments(apartments: Apartment[], filters: Filters): Apartment[] {
  return apartments.filter(
    (apartment) =>
      (filters.bedrooms === null ||
        (filters.bedrooms >= 3 ? apartment.bedrooms >= 3 : apartment.bedrooms === filters.bedrooms)) &&
      (filters.bathrooms === null ||
        (filters.bathrooms >= 2 ? apartment.bathrooms >= 2 : apartment.bathrooms === filters.bathrooms)) &&
      apartment.areaM2 >= filters.minAreaM2 &&
      (filters.floor === null || apartment.floor === filters.floor) &&
      apartment.sunHoursJune >= filters.minSunHours,
  )
}

export function countActiveFilters(filters: Filters): number {
  return [
    filters.bedrooms !== null,
    filters.bathrooms !== null,
    filters.minAreaM2 > 0,
    filters.floor !== null,
    filters.minSunHours > 0,
  ].filter(Boolean).length
}
