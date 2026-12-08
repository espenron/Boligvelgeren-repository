// Shared types for apartments. Changing a type here affects many files:
// tell the team in the stand-up before you change it.

export type Building = 'A' | 'B' | 'C'

export type SunType = 'morning' | 'allDay' | 'evening'

export type ViewType = 'park' | 'fjord' | 'courtyard'

export type EnergyClass = 'A' | 'B' | 'C'

export type Facing =
  'north' | 'northEast' | 'east' | 'southEast' | 'south' | 'southWest' | 'west' | 'northWest'

export type Outdoor = 'none' | 'balcony' | 'roofTerrace'

export type Room = 'livingRoom' | 'kitchen' | 'bedroom' | 'bathroom' | 'balcony'

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export interface Apartment {
  id: string // building + floor + number, e.g. "B-402"
  building: Building
  summary: string
  floor: number
  areaM2: number
  rooms: number
  bedrooms: number
  bathrooms: number
  priceNok: number // whole kroner
  sunType: SunType
  sunHoursJune: number // hours of sun in the living room on a day in June
  sunHoursDecember: number
  view: ViewType
  energyClass: EnergyClass
  facing: Facing // direction the living room faces
  outdoor: Outdoor
}
