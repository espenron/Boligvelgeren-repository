import type { Season } from '../types/apartment'
import type { LocalDate, SolarSite } from '../types/sun'

// Illustrative location for the made-up Solhagen project: central Oslo.
// NOT the location of a real building.
export const solarSite: SolarSite = {
  latitude: 59.9139,
  longitude: 10.7522,
  timeZone: 'Europe/Oslo',
}

// One example day per season. Not an average for the whole season.
export const seasonDates: Record<Season, LocalDate> = {
  spring: { year: 2026, month: 3, day: 20 },
  summer: { year: 2026, month: 6, day: 21 },
  autumn: { year: 2026, month: 9, day: 23 },
  winter: { year: 2026, month: 12, day: 21 },
}
