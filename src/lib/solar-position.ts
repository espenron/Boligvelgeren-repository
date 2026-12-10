import * as SunCalc from 'suncalc'
import type { Facing } from '../types/apartment'
import type { LocalDate, SolarSite, SunInterval, SunPosition } from '../types/sun'

// Pure astronomy helpers on top of SunCalc v2 (degrees, azimuth clockwise from north).
// Says nothing about shadows from buildings, terrain or balconies.

export const minutesPerDay = 24 * 60
export const sampleStepMinutes = 5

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

// Smallest angle between two compass directions, 0–180. Handles the 359° → 0° wrap.
export function angleDifference(a: number, b: number): number {
  const diff = (((a - b) % 360) + 360) % 360
  return diff > 180 ? 360 - diff : diff
}

// Nearest of the eight compass directions for an azimuth.
export function nearestFacing(azimuth: number): Facing {
  const facings = Object.keys(facingAzimuth) as Facing[]
  const index = Math.round(((((azimuth % 360) + 360) % 360) / 45) % 8) % 8
  return facings[index]
}

// Can the sun shine straight onto a window facing this way? (Above the horizon and in front of it.)
export function canSunReachWindow(position: SunPosition, windowAzimuth: number): boolean {
  return position.altitude > 0 && angleDifference(position.azimuth, windowAzimuth) < 90
}

// Offset from UTC in minutes for the time zone at a given instant, e.g. +120 for Oslo in summer.
export function timeZoneOffsetMinutes(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(instant)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((item) => item.type === type)?.value ?? 0)
  const wallClockAsUtc = Date.UTC(
    part('year'),
    part('month') - 1,
    part('day'),
    part('hour'),
    part('minute'),
    part('second'),
  )
  return Math.round((wallClockAsUtc - instant.getTime()) / 60_000)
}

export interface LocalDay {
  midnightMs: number // UTC milliseconds at local midnight
  utcOffsetMinutes: number
}

// Local midnight in the site's time zone, independent of the device's own zone.
// Uses the offset at local noon, which is right for days without a DST switch.
export function localDay(date: LocalDate, timeZone: string): LocalDay {
  const noonAsUtc = Date.UTC(date.year, date.month - 1, date.day, 12)
  const utcOffsetMinutes = timeZoneOffsetMinutes(new Date(noonAsUtc), timeZone)
  const midnightMs = Date.UTC(date.year, date.month - 1, date.day) - utcOffsetMinutes * 60_000
  return { midnightMs, utcOffsetMinutes }
}

export function sunPositionAt(day: LocalDay, minute: number, site: SolarSite): SunPosition {
  const instant = new Date(day.midnightMs + minute * 60_000)
  const { azimuth, altitude } = SunCalc.getPosition(instant, site.latitude, site.longitude)
  return { azimuth, altitude }
}

export interface SunSample extends SunPosition {
  minute: number // middle of the sample interval
}

export interface SunDay {
  day: LocalDay
  samples: SunSample[] // every sampleStepMinutes through the local day
  sunriseMinute: number | null
  sunsetMinute: number | null
  solarNoonMinute: number
  alwaysUp: boolean
  alwaysDown: boolean
}

function minuteOfDay(instant: Date | null, day: LocalDay): number | null {
  return instant ? (instant.getTime() - day.midnightMs) / 60_000 : null
}

export function computeSunDay(date: LocalDate, site: SolarSite): SunDay {
  const day = localDay(date, site.timeZone)
  const samples: SunSample[] = []
  for (let start = 0; start < minutesPerDay; start += sampleStepMinutes) {
    const minute = start + sampleStepMinutes / 2
    samples.push({ minute, ...sunPositionAt(day, minute, site) })
  }
  const noon = new Date(day.midnightMs + 12 * 60 * 60_000)
  const times = SunCalc.getTimes(noon, site.latitude, site.longitude, 0, day.utcOffsetMinutes)
  return {
    day,
    samples,
    sunriseMinute: minuteOfDay(times.sunrise, day),
    sunsetMinute: minuteOfDay(times.sunset, day),
    solarNoonMinute: minuteOfDay(times.solarNoon, day) ?? 12 * 60,
    alwaysUp: times.alwaysUp === true,
    alwaysDown: times.alwaysDown === true,
  }
}

// Continuous periods where the sun can reach a window facing `windowAzimuth`.
export function sunIntervals(samples: SunSample[], windowAzimuth: number): SunInterval[] {
  const intervals: SunInterval[] = []
  for (const sample of samples) {
    if (!canSunReachWindow(sample, windowAzimuth)) continue
    const startMinute = sample.minute - sampleStepMinutes / 2
    const last = intervals.at(-1)
    if (last && last.endMinute === startMinute) last.endMinute = startMinute + sampleStepMinutes
    else intervals.push({ startMinute, endMinute: startMinute + sampleStepMinutes })
  }
  return intervals
}

export function totalMinutes(intervals: SunInterval[]): number {
  return intervals.reduce((sum, interval) => sum + interval.endMinute - interval.startMinute, 0)
}
