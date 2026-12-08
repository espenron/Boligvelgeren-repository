import { seasonDates, siteLocation } from '../data/site-location'
import type { Room, Season } from '../types/apartment'
import type { DaySunSample, RoomWindows, SunEvents, SunInterval, SunPosition } from '../types/sun'
import {
  formatDuration,
  formatMinuteOfDay,
  getDaySunSamples,
  getSunEvents,
  getSunIntervals,
  getSunPosition,
  sunReachesAnyWindow,
  totalIntervalMinutes,
  zonedTimeToDate,
} from './solar-position'

// G1 experiment: astronomical sun model (SunCalc) for the "Følg solen hjem" screen only.
// Uses an example location (Oslo) and made-up window directions. "Possible direct sun" means the
// sun is above the horizon and in front of a window. Shadows from buildings and terrain are NOT included.
// The rest of the app still shows sunHoursJune/sunHoursDecember from the example data.

const daySamplesCache = new Map<Season, DaySunSample[]>()
const dayEventsCache = new Map<Season, SunEvents>()

function daySamples(season: Season): DaySunSample[] {
  let samples = daySamplesCache.get(season)
  if (!samples) {
    samples = getDaySunSamples(seasonDates[season], siteLocation)
    daySamplesCache.set(season, samples)
  }
  return samples
}

export function sunEvents(season: Season): SunEvents {
  let events = dayEventsCache.get(season)
  if (!events) {
    events = getSunEvents(seasonDates[season], siteLocation)
    dayEventsCache.set(season, events)
  }
  return events
}

// The whole local day: the sun's path, used to draw the sun track
export function sunPath(season: Season): DaySunSample[] {
  return daySamples(season)
}

export function sunPositionAt(season: Season, minuteOfDay: number): SunPosition {
  return getSunPosition(
    zonedTimeToDate(seasonDates[season], minuteOfDay, siteLocation.timeZone),
    siteLocation,
  )
}

const intervalsCache = new Map<string, SunInterval[]>()

// Intervals with possible direct sun through a room's windows. Empty for rooms without windows.
export function sunIntervals(windows: RoomWindows, season: Season, room: Room): SunInterval[] {
  const roomWindows = windows[room] ?? []
  if (roomWindows.length === 0) return []
  const key = `${season}|${roomWindows.join(',')}`
  let intervals = intervalsCache.get(key)
  if (!intervals) {
    intervals = getSunIntervals(daySamples(season), roomWindows)
    intervalsCache.set(key, intervals)
  }
  return intervals
}

// Is there possible direct sun in the room at the given local minute (0–1440)?
// Uses the exact sun position, so it matches the sun and rays drawn in the room model.
export function hasSunAt(windows: RoomWindows, season: Season, room: Room, minuteOfDay: number): boolean {
  return sunReachesAnyWindow(sunPositionAt(season, minuteOfDay), windows[room] ?? [])
}

// Possible direct sun in the room, in hours (not rounded)
export function sunHours(windows: RoomWindows, season: Season, room: Room): number {
  return totalIntervalMinutes(sunIntervals(windows, season, room)) / 60
}

export function sunDuration(windows: RoomWindows, season: Season, room: Room): string {
  return formatDuration(totalIntervalMinutes(sunIntervals(windows, season, room)))
}

export function sunRange(windows: RoomWindows, season: Season, room: Room): string {
  if ((windows[room] ?? []).length === 0) return 'Ingen vinduer, så ingen direkte sol'
  const intervals = sunIntervals(windows, season, room)
  if (intervals.length === 0) return 'Ingen mulig direkte sol denne dagen'
  const parts = intervals.map(
    (interval) => `${formatMinuteOfDay(interval.startMinute)}–${formatMinuteOfDay(interval.endMinute)}`,
  )
  return `Mulig direkte sol kl. ${parts.join(' og ')}`
}

// "21. juni 2026"
export function formatSeasonDate(season: Season): string {
  const [year, month, day] = seasonDates[season].split('-').map(Number)
  return new Intl.DateTimeFormat('nb-NO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
