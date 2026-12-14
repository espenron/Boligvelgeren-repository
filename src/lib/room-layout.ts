import type { Apartment } from '../types/apartment'
import type { FloorPlan, PlanWindow, SunPosition } from '../types/sun'
import { facingAzimuth } from './solar-position'

const sideOffset = { top: 0, right: 90, bottom: 180, left: 270 }

export function windowAzimuth(apartment: Apartment, opening: PlanWindow) {
  return (facingAzimuth[apartment.facing] + sideOffset[opening.side]) % 360
}

// Convert solar azimuth to screen coordinates relative to the front facade.
export function planDirection(apartment: Apartment, position: SunPosition) {
  const angle = ((position.azimuth - facingAzimuth[apartment.facing]) * Math.PI) / 180
  return { x: Math.sin(angle), y: -Math.cos(angle) }
}

export function windowEdge({ start, end, wall, side }: PlanWindow) {
  return side === 'top' || side === 'bottom'
    ? { x1: start, y1: wall, x2: end, y2: wall }
    : { x1: wall, y1: start, x2: wall, y2: end }
}

// Approximate projection from a 2.1 m window head, limited to the room by an SVG clip.
// The plan scale comes from the listed area and interior footprint, excluding the terrace.
export function sunlightVector(apartment: Apartment, plan: FloorPlan, sun: SunPosition) {
  const [left, , right, bottom] = plan.bounds
  const facade = plan.rooms[0].windows[0].wall
  const width = right - (plan.interiorLeft ?? left)
  const height = bottom - facade
  const unitsPerMetre = Math.sqrt((width * height) / apartment.areaM2)
  const depth =
    sun.altitude > 0
      ? Math.min((2.1 * unitsPerMetre) / Math.tan((sun.altitude * Math.PI) / 180), Math.hypot(width, height))
      : 0
  const direction = planDirection(apartment, sun)
  return { dx: -direction.x * depth, dy: -direction.y * depth }
}
