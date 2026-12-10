import { facingGroups } from '../data/filter-options'
import type { Apartment } from '../types/apartment'
import type { Filters, NumberRange } from '../types/filters'

export function isRangeSet(range: NumberRange): boolean {
  return range.min !== null || range.max !== null
}

// Both ends count: "fra 4 000 000 til 6 000 000" includes 6 000 000.
function inRange(value: number, range: NumberRange): boolean {
  return (range.min === null || value >= range.min) && (range.max === null || value <= range.max)
}

// An empty list means "all".
function matchesList<T>(list: T[], value: T): boolean {
  return list.length === 0 || list.includes(value)
}

export function filterApartments(apartments: Apartment[], filters: Filters): Apartment[] {
  return apartments.filter(
    (apartment) =>
      inRange(apartment.priceNok, filters.priceNok) &&
      apartment.bedrooms >= filters.minBedrooms &&
      apartment.sunHoursJune >= filters.minSunHours &&
      inRange(apartment.areaM2, filters.areaM2) &&
      matchesList(filters.floors, apartment.floor) &&
      matchesList(filters.views, apartment.view) &&
      (filters.outdoors.length === 0 ||
        (apartment.outdoor !== 'none' && filters.outdoors.includes(apartment.outdoor))) &&
      apartment.bathrooms >= filters.minBathrooms &&
      matchesList(filters.facings, facingGroups[apartment.facing]),
  )
}

// How many apartments are left if one filter is changed and the rest stay. Used for "(3)" on each choice.
export function countWith(apartments: Apartment[], filters: Filters, change: Partial<Filters>): number {
  return filterApartments(apartments, { ...filters, ...change }).length
}

// Turn one value on or off in a list filter.
export function toggleInList<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

export function countActiveFilters(filters: Filters): number {
  return [
    isRangeSet(filters.priceNok),
    filters.minBedrooms > 0,
    filters.minSunHours > 0,
    isRangeSet(filters.areaM2),
    filters.floors.length > 0,
    filters.views.length > 0,
    filters.outdoors.length > 0,
    filters.minBathrooms > 0,
    filters.facings.length > 0,
  ].filter(Boolean).length
}
