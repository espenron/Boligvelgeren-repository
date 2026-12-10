import { roomWindows } from '../data/room-windows'
import { monthDates, months, solarSite } from '../data/solar-site'
import type { Apartment, Facing, Room } from '../types/apartment'
import type { Month, SunInterval } from '../types/sun'
import {
  canSunReachWindow,
  computeSunDay,
  facingAzimuth,
  sunIntervals,
  sunPositionAt,
  totalMinutes,
  type SunDay,
} from './solar-position'

// "Følg solen hjem": possible direct sun per room, from SunCalc and made-up window directions.
// Only the sun screen uses this model. Other screens keep sunHoursJune/sunHoursDecember.

const sunDayCache = new Map<Month, SunDay>()

// The example day for a month. Computed once per month, then reused.
export function getSunDay(month: Month): SunDay {
  let sunDay = sunDayCache.get(month)
  if (!sunDay) {
    sunDay = computeSunDay(monthDates[month], solarSite)
    sunDayCache.set(month, sunDay)
  }
  return sunDay
}

// Rooms drawn for this apartment. Balcony only if it has one.
export function apartmentRooms(apartment: Apartment): Room[] {
  const rooms: Room[] = ['livingRoom', 'kitchen', 'bedroom', 'bathroom']
  return apartment.outdoor === 'none' ? rooms : [...rooms, 'balcony']
}

// Direction of the room's window, or undefined if it has none.
export function roomWindow(apartment: Apartment, room: Room): Facing | undefined {
  if (room === 'balcony' && apartment.outdoor === 'none') return undefined
  const windows = roomWindows[apartment.id] ?? { livingRoom: apartment.facing }
  return windows[room]
}

const intervalCache = new Map<string, SunInterval[]>()

export function roomSunIntervals(apartment: Apartment, month: Month, room: Room): SunInterval[] {
  const facing = roomWindow(apartment, room)
  if (!facing) return []
  const key = `${month}:${facing}`
  let intervals = intervalCache.get(key)
  if (!intervals) {
    intervals = sunIntervals(getSunDay(month).samples, facingAzimuth[facing])
    intervalCache.set(key, intervals)
  }
  return intervals
}

// Estimated hours of possible direct sun through the room's window (decimal, 5-minute steps).
export function sunHours(apartment: Apartment, month: Month, room: Room = 'livingRoom'): number {
  return totalMinutes(roomSunIntervals(apartment, month, room)) / 60
}

// Can the sun reach the room's window at this minute of the local day?
export function hasSunAt(apartment: Apartment, month: Month, room: Room, minute: number): boolean {
  const facing = roomWindow(apartment, room)
  if (!facing) return false
  const position = sunPositionAt(getSunDay(month).day, minute, solarSite)
  return canSunReachWindow(position, facingAzimuth[facing])
}

export function formatClock(minute: number): string {
  const rounded = Math.round(minute) % (24 * 60)
  const hours = Math.floor(rounded / 60)
  const minutes = rounded % 60
  return `${String(hours).padStart(2, '0')}.${String(minutes).padStart(2, '0')}`
}

export function formatDuration(hours: number): string {
  const totalMinutesRounded = Math.round(hours * 60)
  const whole = Math.floor(totalMinutesRounded / 60)
  const rest = totalMinutesRounded % 60
  if (whole === 0) return `${rest} min`
  return rest === 0 ? `${whole} t` : `${whole} t ${rest} min`
}

export function sunRange(apartment: Apartment, month: Month, room: Room): string {
  if (!roomWindow(apartment, room)) return 'Ingen vindu, så ingen direkte sol'
  const intervals = roomSunIntervals(apartment, month, room)
  if (intervals.length === 0) return 'Ingen mulig direkte sol denne dagen'
  const parts = intervals.map(
    (interval) => `${formatClock(interval.startMinute)}–${formatClock(interval.endMinute)}`,
  )
  return `Mulig sol ca. kl. ${parts.join(' og ')}`
}

export interface MonthSun {
  month: Month
  hours: number
}

// Hours of possible direct sun through the room's window on each month's example day.
export function yearlySunHours(apartment: Apartment, room: Room): MonthSun[] {
  return months.map((month) => ({ month, hours: sunHours(apartment, month, room) }))
}

export function monthName(month: Month, style: 'long' | 'short' = 'long'): string {
  const name = new Intl.DateTimeFormat('nb-NO', { month: style, timeZone: 'UTC' }).format(
    new Date(Date.UTC(2026, month - 1, 1)),
  )
  return name.replace('.', '')
}

export function formatExampleDate(month: Month): string {
  const { year, day } = monthDates[month]
  return new Intl.DateTimeFormat('nb-NO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
