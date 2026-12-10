import type { Facing } from '../types/apartment'
import type { FacingGroup } from '../types/filters'

// The choices in the filter. They show where the product can go, but stay within the range of
// the sample apartments (no choice above the highest or below the lowest value).
// Price and area are typed from–to, so they have no fixed choices here.

export const bedroomOptions = [1, 2, 3]
export const sunHourOptions = [4, 6, 8, 10] // June, as in "Følg solen" and the sorting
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
