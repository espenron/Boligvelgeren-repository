// Coordinates in the original 2400 × 1800 Solhagen floor plans.
export interface PlanWindow {
  side: 'top' | 'left' | 'right' | 'bottom'
  wall: number
  start: number
  end: number
}

export interface PlanRoom {
  label: string
  center: [x: number, y: number, vertical?: boolean] // printed label on the plan
  outline: string
  windows: PlanWindow[]
  outdoor?: boolean
}

export interface FloorPlan {
  bounds: [left: number, top: number, right: number, bottom: number]
  interiorLeft?: number // when the terrace extends past the left wall
  rooms: PlanRoom[]
}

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

// Minutes after local midnight. End is exclusive.
export interface SunInterval {
  startMinute: number
  endMinute: number
}
