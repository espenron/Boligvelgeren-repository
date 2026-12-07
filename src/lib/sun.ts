import type { Apartment, Room, Season } from '../types/apartment'

// A very simplified, made-up sun model for the prototype. NOT real sun data.
// Each sun type has a window of hours with direct sun in summer; other seasons shrink it.

const summerWindow: Record<Apartment['sunType'], [number, number]> = {
  morning: [6, 13],
  allDay: [9, 21],
  evening: [13, 22],
}

const seasonFactor: Record<Season, number> = {
  summer: 1,
  spring: 0.7,
  autumn: 0.55,
  winter: 0.2,
}

// Rooms facing the same way as the living room get the same sun; others get less.
const roomFactor: Record<Room, number> = {
  livingRoom: 1,
  balcony: 1,
  kitchen: 0.6,
  bedroom: 0.4,
  bathroom: 0,
}

export function sunHours(apartment: Apartment, season: Season, room: Room = 'livingRoom'): number {
  const base =
    season === 'summer'
      ? apartment.sunHoursJune
      : season === 'winter'
        ? apartment.sunHoursDecember
        : Math.round(apartment.sunHoursJune * seasonFactor[season])
  return Math.round(base * roomFactor[room])
}

// Is there direct sun in the room at the given hour (0–23)?
export function hasSunAt(apartment: Apartment, season: Season, room: Room, hour: number): boolean {
  const hours = sunHours(apartment, season, room)
  if (hours === 0) return false
  const [start, end] = summerWindow[apartment.sunType]
  const middle = (start + end) / 2
  return hour >= middle - hours / 2 && hour < middle + hours / 2
}

export function sunRange(apartment: Apartment, season: Season, room: Room): string {
  const hours = sunHours(apartment, season, room)
  if (hours === 0) return 'Ingen direkte sol'
  const [start, end] = summerWindow[apartment.sunType]
  const middle = (start + end) / 2
  const from = Math.round(middle - hours / 2)
  return `Sol ca. kl. ${String(from).padStart(2, '0')}–${String(from + hours).padStart(2, '0')}`
}
