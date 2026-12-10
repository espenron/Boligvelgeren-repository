import type { Facing, Room } from '../types/apartment'
import { angleDifference, facingAzimuth } from './solar-position'

// Places rooms in the illustrative room model so each window sits on an outer wall facing its direction.
// Four rooms go in a 2 × 2 plan (one per corner). A balcony is drawn outside the wall it faces.

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface PlacedRoom {
  room: Room
  box: Box
  window?: { x: number; y: number; vertical: boolean }
}

export interface PlanSize {
  halfWidth: number
  halfHeight: number
  gap: number
  balconyDepth: number
}

// Each corner has outer walls covering a quarter of the compass (azimuth from, to).
const corners = [
  { column: 0, row: 0, from: 270, to: 360 }, // top left: west and north
  { column: 1, row: 0, from: 0, to: 90 }, // top right: north and east
  { column: 0, row: 1, from: 180, to: 270 }, // bottom left: south and west
  { column: 1, row: 1, from: 90, to: 180 }, // bottom right: east and south
]

function distanceToArc(azimuth: number, from: number, to: number): number {
  const normalized = ((azimuth % 360) + 360) % 360
  const inside = to === 360 ? normalized >= from || normalized === 0 : normalized >= from && normalized <= to
  return inside ? 0 : Math.min(angleDifference(normalized, from), angleDifference(normalized, to))
}

function permutations<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items]
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest]),
  )
}

// Where a ray from the box centre in this direction meets the box edge.
function edgePoint(box: Box, azimuth: number): { x: number; y: number; vertical: boolean } {
  const dx = Math.sin((azimuth * Math.PI) / 180)
  const dy = -Math.cos((azimuth * Math.PI) / 180)
  const toSide = Math.abs(dx) > 1e-9 ? box.width / 2 / Math.abs(dx) : Infinity
  const toTopOrBottom = Math.abs(dy) > 1e-9 ? box.height / 2 / Math.abs(dy) : Infinity
  const t = Math.min(toSide, toTopOrBottom)
  return {
    x: box.x + box.width / 2 + dx * t,
    y: box.y + box.height / 2 + dy * t,
    vertical: toSide <= toTopOrBottom,
  }
}

export function layoutRooms(
  windows: Partial<Record<Room, Facing>>,
  rooms: Room[],
  size: PlanSize,
): PlacedRoom[] {
  const { halfWidth, halfHeight, gap, balconyDepth } = size
  const cellWidth = halfWidth - gap / 2
  const cellHeight = halfHeight - gap / 2
  const inside = rooms.filter((room) => room !== 'balcony').slice(0, corners.length)

  // Try every placement and keep the one where windows point most nearly out of their corner.
  let best = inside
  let bestScore = Infinity
  for (const order of permutations(inside)) {
    const score = order.reduce((sum, room, index) => {
      const facing = windows[room]
      return facing ? sum + distanceToArc(facingAzimuth[facing], corners[index].from, corners[index].to) : sum
    }, 0)
    if (score < bestScore) {
      best = order
      bestScore = score
    }
  }

  const placed: PlacedRoom[] = best.map((room, index) => {
    const corner = corners[index]
    const box = {
      x: -halfWidth + corner.column * (cellWidth + gap),
      y: -halfHeight + corner.row * (cellHeight + gap),
      width: cellWidth,
      height: cellHeight,
    }
    const facing = windows[room]
    return { room, box, window: facing ? edgePoint(box, facingAzimuth[facing]) : undefined }
  })

  const balconyFacing = rooms.includes('balcony') ? windows.balcony : undefined
  if (balconyFacing) {
    const azimuth = facingAzimuth[balconyFacing]
    const side = Math.round(azimuth / 90) % 4 // 0 north, 1 east, 2 south, 3 west
    const vertical = side === 1 || side === 3
    const box: Box = vertical
      ? {
          x: side === 1 ? halfWidth + gap : -halfWidth - gap - balconyDepth,
          y: -halfHeight,
          width: balconyDepth,
          height: halfHeight * 2,
        }
      : {
          x: -halfWidth,
          y: side === 2 ? halfHeight + gap : -halfHeight - gap - balconyDepth,
          width: halfWidth * 2,
          height: balconyDepth,
        }
    placed.push({ room: 'balcony', box, window: edgePoint(box, side * 90) })
  }
  return placed
}
