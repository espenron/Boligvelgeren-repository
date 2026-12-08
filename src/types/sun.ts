// Types for the astronomical sun model on the "Følg solen hjem" screen (G1 experiment).
import type { Facing, Room } from './apartment'

// Window directions per room. A missing room does not exist in the apartment
// (e.g. no balcony). An empty list means the room has no windows (e.g. bathroom).
export type RoomWindows = Partial<Record<Room, Facing[]>>

export interface SiteLocation {
  label: string
  latitude: number
  longitude: number
  timeZone: string // IANA name, e.g. "Europe/Oslo"
}

// Degrees. Azimuth is clockwise from north (0 = N, 90 = E, 180 = S, 270 = W).
export interface SunPosition {
  azimuthDeg: number
  altitudeDeg: number
}

// Minutes after local midnight, end exclusive. 0–1440.
export interface SunInterval {
  startMinute: number
  endMinute: number
}

// Local sun events as minutes after midnight. null when the event does not happen that day.
export interface SunEvents {
  sunriseMinute: number | null
  sunsetMinute: number | null
  solarNoonMinute: number | null
  maxAltitudeDeg: number
}

export interface DaySunSample {
  startMinute: number
  position: SunPosition // position in the middle of the sample
}

// One room's possible direct sun for the chosen day, ready for display
export interface RoomSunSummary {
  room: Room
  name: string
  hasWindows: boolean
  intervals: SunInterval[]
  totalMinutes: number
}
