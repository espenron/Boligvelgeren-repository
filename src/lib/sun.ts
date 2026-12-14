import { floorPlans } from '../data/room-windows'
import { monthDates, months, solarSite } from '../data/solar-site'
import type { Apartment } from '../types/apartment'
import type { Month, PlanRoom, SunInterval, SunPosition } from '../types/sun'
import { windowAzimuth } from './room-layout'
import {
  angleDifference,
  canSunReachWindow,
  computeSunDay,
  sampleStepMinutes,
  sunIntervals,
  totalMinutes,
  type SunDay,
} from './solar-position'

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

export function getSunPlan(apartment: Apartment) {
  return floorPlans[apartment.id]
}

export function sunAt(month: Month, minute: number) {
  return getSunDay(month).samples[minute / sampleStepMinutes]
}

// Illustration only: favour higher sun and less oblique light through each window.
function lightScore(position: SunPosition, direction: number) {
  if (!canSunReachWindow(position, direction)) return 0
  const radians = Math.PI / 180
  const angle = angleDifference(position.azimuth, direction) * radians
  return Math.sin(position.altitude * radians) * Math.cos(angle) ** 2
}

const thresholdCache = new Map<string, number>()

// Use the listing's living room hours as anchors. Keep the strongest five-minute
// samples and apply the same cutoff to all orientations in this apartment.
function lightThreshold(apartment: Apartment, month: Month) {
  const key = `${apartment.id}:${month}`
  const cached = thresholdCache.get(key)
  if (cached !== undefined) return cached

  const summer = (1 + Math.cos(((month - 6) * Math.PI) / 6)) / 2
  const hours = apartment.sunHoursDecember * (1 - summer) + apartment.sunHoursJune * summer
  const count = Math.round((hours * 60) / sampleStepMinutes)
  const living = getSunPlan(apartment).rooms[0]
  const directions = living.windows.map((opening) => windowAzimuth(apartment, opening))
  const scores = getSunDay(month)
    .samples.map((position) => Math.max(...directions.map((direction) => lightScore(position, direction))))
    .sort((a, b) => b - a)
  const threshold = count === 0 ? Infinity : Math.max(Number.EPSILON, scores[count - 1])
  thresholdCache.set(key, threshold)
  return threshold
}

export function litWindows(apartment: Apartment, rooms: PlanRoom[], month: Month, position: SunPosition) {
  const threshold = lightThreshold(apartment, month)
  return new Set(
    rooms
      .flatMap((room) => room.windows)
      .filter((opening) => lightScore(position, windowAzimuth(apartment, opening)) >= threshold),
  )
}

const intervalCache = new Map<string, SunInterval[]>()

// The same window directions are used for the floor plan, summary and yearly chart.
export function roomSunIntervals(apartment: Apartment, month: Month, rooms: PlanRoom[]) {
  const angles = rooms.flatMap((room) => room.windows.map((opening) => windowAzimuth(apartment, opening)))
  const directions = [...new Set(angles)].sort((a, b) => a - b)
  const key = `${apartment.id}:${month}:${directions.join(',')}`
  let intervals = intervalCache.get(key)
  if (!intervals) {
    const threshold = lightThreshold(apartment, month)
    intervals = sunIntervals(getSunDay(month).samples, (position) =>
      directions.some((direction) => lightScore(position, direction) >= threshold),
    )
    intervalCache.set(key, intervals)
  }
  return intervals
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

export function sunRange(intervals: SunInterval[]): string {
  if (intervals.length === 0) return 'Ingen direkte sol denne dagen'
  return intervals
    .map((interval) => `${formatClock(interval.startMinute)}–${formatClock(interval.endMinute)}`)
    .join(' og ')
}

export function yearlySunHours(apartment: Apartment, rooms: PlanRoom[]) {
  return months.map((month) => ({
    month,
    hours: totalMinutes(roomSunIntervals(apartment, month, rooms)) / 60,
  }))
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
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
