import type { Facing, Room } from '../types/apartment'
import type { RoomWindows } from '../types/sun'
import { facingAzimuth } from './solar-position'

// Schematic floor plan for the sun model: a 3 × 3 grid where each room sits on the side its
// windows face (east-facing rooms to the right, since east is right on the compass).
// The balcony is drawn outside the plan. Not a real floor plan.

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface PlacedRoom {
  room: Room
  rect: Rect
  outdoor: boolean
}

const compassOrder: Facing[] = [
  'north',
  'northEast',
  'east',
  'southEast',
  'south',
  'southWest',
  'west',
  'northWest',
]
const indoorRooms: Room[] = ['livingRoom', 'kitchen', 'bedroom', 'bathroom']
const CENTER = -1 // index for the middle cell

// Unit grid step (-1, 0, 1) in x (east) and y (south) for a direction
function step(facing: Facing): [number, number] {
  const radians = (facingAzimuth[facing] * Math.PI) / 180
  return [Math.round(Math.sin(radians)), Math.round(-Math.cos(radians))]
}

function cellRect(cell: number, half: number): Rect {
  const size = (half * 2) / 3
  const [col, row] = cell === CENTER ? [0, 0] : step(compassOrder[cell])
  return { x: (col - 0.5) * size, y: (row - 0.5) * size, width: size, height: size }
}

function findFreeCell(preferred: number, taken: Set<number>): number {
  if (preferred === CENTER && !taken.has(CENTER)) return CENTER
  const start = preferred === CENTER ? 0 : preferred
  for (const offset of [0, 1, -1, 2, -2, 3, -3, 4]) {
    const cell = (start + offset + 8) % 8
    if (!taken.has(cell)) return cell
  }
  return CENTER
}

export function layoutRooms(windows: RoomWindows, planHalf: number, balconyDepth: number): PlacedRoom[] {
  const taken = new Set<number>()
  const placed: PlacedRoom[] = []

  for (const room of indoorRooms) {
    const roomWindows = windows[room]
    if (!roomWindows) continue
    const preferred = roomWindows.length > 0 ? compassOrder.indexOf(roomWindows[0]) : CENTER
    const cell = findFreeCell(preferred, taken)
    taken.add(cell)
    placed.push({ room, rect: cellRect(cell, planHalf), outdoor: false })
  }

  const balcony = windows.balcony
  if (balcony && balcony.length > 0) {
    // Outside the plan, on the side of the balcony's main direction
    const [dx, dy] = step(balcony[0])
    const cell = cellRect(compassOrder.indexOf(balcony[0]), planHalf)
    const span = (d: number, start: number, size: number): [number, number] =>
      d === 0 ? [start, size] : d > 0 ? [planHalf, balconyDepth] : [-planHalf - balconyDepth, balconyDepth]
    const [x, width] = span(dx, cell.x, cell.width)
    const [y, height] = span(dy, cell.y, cell.height)
    placed.push({ room: 'balcony', rect: { x, y, width, height }, outdoor: true })
  }

  return placed
}

// Where a window facing this way sits on the room's wall, and the wall segment for drawing it
export function windowOnWall(rect: Rect, facing: Facing, length: number) {
  const radians = (facingAzimuth[facing] * Math.PI) / 180
  const ux = Math.sin(radians)
  const uy = -Math.cos(radians)
  const cx = rect.x + rect.width / 2
  const cy = rect.y + rect.height / 2
  const t = Math.min(
    Math.abs(ux) > 1e-9 ? rect.width / 2 / Math.abs(ux) : Infinity,
    Math.abs(uy) > 1e-9 ? rect.height / 2 / Math.abs(uy) : Infinity,
  )
  const x = cx + ux * t
  const y = cy + uy * t
  // Segment perpendicular to the facing direction
  const px = -uy * (length / 2)
  const py = ux * (length / 2)
  return { x, y, x1: x - px, y1: y - py, x2: x + px, y2: y + py }
}

// SVG coordinates for a sun position: north up, east right. Higher sun = closer to the plan.
export function sunPoint(
  azimuthDeg: number,
  altitudeDeg: number,
  horizonRadius: number,
  zenithRadius: number,
) {
  const altitude = Math.min(Math.max(altitudeDeg, 0), 90)
  const radius = horizonRadius - (horizonRadius - zenithRadius) * (altitude / 90)
  const radians = (azimuthDeg * Math.PI) / 180
  return { x: radius * Math.sin(radians), y: -radius * Math.cos(radians) }
}
