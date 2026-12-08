import type { Season } from '../types/apartment'
import type { SiteLocation } from '../types/sun'

// Illustrative location for the made-up Solhagen project: central Oslo.
// NOT the real location of any housing project.
export const siteLocation: SiteLocation = {
  label: 'Oslo (eksempel)',
  latitude: 59.9139,
  longitude: 10.7522,
  timeZone: 'Europe/Oslo',
}

// One example day per season (ISO date, local). Not an average for the whole season.
export const seasonDates: Record<Season, string> = {
  spring: '2026-03-20',
  summer: '2026-06-21',
  autumn: '2026-09-23',
  winter: '2026-12-21',
}
