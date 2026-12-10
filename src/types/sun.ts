// Types for the astronomical sun model on the sun screen (PBI G1, local experiment).
import type { Facing, Room } from './apartment'

// Which way each room's window faces. A room that is missing has no window.
export type RoomWindows = Partial<Record<Room, Facing>>

export interface SolarSite {
  latitude: number
  longitude: number
  timeZone: string // IANA zone, e.g. "Europe/Oslo"
}

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export interface LocalDate {
  year: number
  month: number // 1–12
  day: number
}

// Sun position in degrees. Azimuth is clockwise from north (0 = N, 90 = E).
export interface SunPosition {
  azimuth: number
  altitude: number
}

// One room in the room model: its name, window direction and sun right now.
export interface RoomSunState {
  room: Room
  label: string
  facing?: Facing // undefined = no window
  sunny: boolean
}

// Minutes after local midnight. End is exclusive.
export interface SunInterval {
  startMinute: number
  endMinute: number
}
