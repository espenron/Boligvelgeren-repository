import type { LocalDate, Month, SolarSite } from '../types/sun'

// Illustrative location for the made-up Solhagen project: central Oslo.
// NOT the location of a real building.
export const solarSite: SolarSite = {
  latitude: 59.9139,
  longitude: 10.7522,
  timeZone: 'Europe/Oslo',
}

export const months: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

// One example day per month (the 21st, close to the solstices and equinoxes).
// Not an average for the whole month.
export const monthDates: Record<Month, LocalDate> = {
  1: { year: 2026, month: 1, day: 21 },
  2: { year: 2026, month: 2, day: 21 },
  3: { year: 2026, month: 3, day: 21 },
  4: { year: 2026, month: 4, day: 21 },
  5: { year: 2026, month: 5, day: 21 },
  6: { year: 2026, month: 6, day: 21 },
  7: { year: 2026, month: 7, day: 21 },
  8: { year: 2026, month: 8, day: 21 },
  9: { year: 2026, month: 9, day: 21 },
  10: { year: 2026, month: 10, day: 21 },
  11: { year: 2026, month: 11, day: 21 },
  12: { year: 2026, month: 12, day: 21 },
}
