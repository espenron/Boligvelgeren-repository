import * as SunCalc from 'suncalc'
import type { Facing } from '../types/apartment'
import type { DaySunSample, SiteLocation, SunEvents, SunInterval, SunPosition } from '../types/sun'

// Pure astronomical helpers on top of SunCalc v2 (degrees, azimuth clockwise from north).
// All local times are wall-clock times in location.timeZone, independent of the device's time zone.

export const MINUTES_PER_DAY = 1440
export const SAMPLE_STEP_MINUTES = 5

// Outward normal of a window, as azimuth in degrees
export const facingAzimuth: Record<Facing, number> = {
  north: 0,
  northEast: 45,
  east: 90,
  southEast: 135,
  south: 180,
  southWest: 225,
  west: 270,
  northWest: 315,
}

const formatters = new Map<string, Intl.DateTimeFormat>()

function zoneFormatter(timeZone: string): Intl.DateTimeFormat {
  let formatter = formatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    })
    formatters.set(timeZone, formatter)
  }
  return formatter
}

function zonedParts(instant: Date, timeZone: string): Record<string, number> {
  const parts: Record<string, number> = {}
  for (const part of zoneFormatter(timeZone).formatToParts(instant)) {
    if (part.type !== 'literal') parts[part.type] = Number(part.value)
  }
  return parts
}

// UTC offset of the zone at the given instant, in minutes east of UTC (Oslo: 60 winter, 120 summer)
export function timeZoneOffsetMinutes(instant: Date, timeZone: string): number {
  const p = zonedParts(instant, timeZone)
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
  return Math.round((asUtc - Math.floor(instant.getTime() / 1000) * 1000) / 60_000)
}

// Local wall-clock time ("2026-06-21", 17 * 60) in the zone -> the matching UTC instant
export function zonedTimeToDate(isoDate: string, minuteOfDay: number, timeZone: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  const wallClockAsUtc = Date.UTC(year, month - 1, day, 0, minuteOfDay)
  const firstGuess = wallClockAsUtc - timeZoneOffsetMinutes(new Date(wallClockAsUtc), timeZone) * 60_000
  // Second pass fixes guesses that landed on the other side of a DST change
  return new Date(wallClockAsUtc - timeZoneOffsetMinutes(new Date(firstGuess), timeZone) * 60_000)
}

// Minutes after local midnight for an instant, in the zone
export function minuteOfDayInZone(instant: Date, timeZone: string): number {
  const p = zonedParts(instant, timeZone)
  return p.hour * 60 + p.minute + p.second / 60
}

export function getSunPosition(instant: Date, location: SiteLocation): SunPosition {
  const { azimuth, altitude } = SunCalc.getPosition(instant, location.latitude, location.longitude)
  return { azimuthDeg: azimuth, altitudeDeg: altitude }
}

export function normalizeDegrees(degrees: number): number {
  return ((degrees % 360) + 360) % 360
}

// Smallest angle between two directions, 0–180. Handles 359° vs 0° correctly.
export function angleDifference(a: number, b: number): number {
  const diff = Math.abs(normalizeDegrees(a) - normalizeDegrees(b))
  return diff > 180 ? 360 - diff : diff
}

// Can the sun potentially reach a window facing this way? Above the horizon and in front of the wall.
export function sunFacesWindow(sun: SunPosition, window: Facing): boolean {
  return sun.altitudeDeg > 0 && angleDifference(sun.azimuthDeg, facingAzimuth[window]) < 90
}

export function sunReachesAnyWindow(sun: SunPosition, windows: Facing[]): boolean {
  return windows.some((window) => sunFacesWindow(sun, window))
}

// Sun positions through the local day, one per step, sampled in the middle of each step
export function getDaySunSamples(
  isoDate: string,
  location: SiteLocation,
  stepMinutes = SAMPLE_STEP_MINUTES,
): DaySunSample[] {
  const samples: DaySunSample[] = []
  for (let startMinute = 0; startMinute < MINUTES_PER_DAY; startMinute += stepMinutes) {
    const instant = zonedTimeToDate(isoDate, startMinute + stepMinutes / 2, location.timeZone)
    samples.push({ startMinute, position: getSunPosition(instant, location) })
  }
  return samples
}

// Merge consecutive samples where the sun can reach a window into intervals
export function getSunIntervals(
  samples: DaySunSample[],
  windows: Facing[],
  stepMinutes = SAMPLE_STEP_MINUTES,
): SunInterval[] {
  const intervals: SunInterval[] = []
  for (const sample of samples) {
    if (!sunReachesAnyWindow(sample.position, windows)) continue
    const last = intervals.at(-1)
    if (last && last.endMinute === sample.startMinute) last.endMinute += stepMinutes
    else intervals.push({ startMinute: sample.startMinute, endMinute: sample.startMinute + stepMinutes })
  }
  return intervals
}

export function totalIntervalMinutes(intervals: SunInterval[]): number {
  return intervals.reduce((sum, interval) => sum + interval.endMinute - interval.startMinute, 0)
}

function validDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime())
}

export function getSunEvents(isoDate: string, location: SiteLocation): SunEvents {
  const noon = zonedTimeToDate(isoDate, 12 * 60, location.timeZone)
  const utcOffset = timeZoneOffsetMinutes(noon, location.timeZone)
  const times = SunCalc.getTimes(noon, location.latitude, location.longitude, 0, utcOffset)
  const toMinute = (value: unknown): number | null =>
    validDate(value) ? minuteOfDayInZone(value, location.timeZone) : null
  const solarNoonMinute = toMinute(times.solarNoon)
  return {
    sunriseMinute: toMinute(times.sunrise),
    sunsetMinute: toMinute(times.sunset),
    solarNoonMinute,
    maxAltitudeDeg: validDate(times.solarNoon) ? getSunPosition(times.solarNoon, location).altitudeDeg : 0,
  }
}

// 1050 -> "17.30" (Norwegian clock format)
export function formatMinuteOfDay(minute: number): string {
  const rounded = Math.min(Math.max(Math.round(minute), 0), MINUTES_PER_DAY)
  const hours = Math.floor(rounded / 60)
  const minutes = rounded % 60
  return `${String(hours).padStart(2, '0')}.${String(minutes).padStart(2, '0')}`
}

// 445 -> "7 t 25 min", 35 -> "35 min", 0 -> "0 t"
export function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = Math.round(totalMinutes % 60)
  if (hours === 0 && minutes === 0) return '0 t'
  if (hours === 0) return `${minutes} min`
  return minutes === 0 ? `${hours} t` : `${hours} t ${minutes} min`
}

// Nearest of the eight compass directions for an azimuth
export function nearestFacing(azimuthDeg: number): Facing {
  const order: Facing[] = [
    'north',
    'northEast',
    'east',
    'southEast',
    'south',
    'southWest',
    'west',
    'northWest',
  ]
  return order[Math.round(normalizeDegrees(azimuthDeg) / 45) % 8]
}
