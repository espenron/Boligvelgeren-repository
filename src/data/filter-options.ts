import type { Facing } from '../types/apartment'
import type { FacingGroup, PriceRange } from '../types/filters'

// The choices in the filter. They show where the product can go, but stay within the range of
// the sample apartments (no choice above the highest or below the lowest value).

export const priceRangeLimits: Record<PriceRange, { min: number; max: number }> = {
  under4500k: { min: 0, max: 4_500_000 },
  from4500kTo6000k: { min: 4_500_000, max: 6_000_000 },
  from6000kTo7500k: { min: 6_000_000, max: 7_500_000 },
  over7500k: { min: 7_500_000, max: Infinity },
}

export const bedroomOptions = [1, 2, 3]
export const sunHourOptions = [4, 6, 8, 10] // June, as in "Følg solen" and the sorting
export const areaOptions = [50, 70, 90]
export const bathroomOptions = [1, 2]
export const floorOptions = [2, 3, 4, 5, 6, 7, 8] // the whole building, also floors with no apartment for sale

export const facingGroups: Record<Facing, FacingGroup> = {
  south: 'south',
  southEast: 'south',
  southWest: 'south',
  west: 'west',
  east: 'east',
  north: 'north',
  northEast: 'north',
  northWest: 'north',
}
