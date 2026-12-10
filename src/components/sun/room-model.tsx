import { facingLabels } from '../../lib/labels'
import { layoutRooms, type PlanSize } from '../../lib/room-layout'
import { nearestFacing } from '../../lib/solar-position'
import type { Facing, Room } from '../../types/apartment'
import type { RoomSunState, SunPosition } from '../../types/sun'
import styles from './room-model.module.css'

interface RoomModelProps {
  rooms: RoomSunState[]
  selectedRoom: Room
  sunPosition: SunPosition
  sunPath: SunPosition[] // positions through the day, every few minutes
}

// SVG coordinates: centre (0, 0), north up, east right.
const horizonRadius = 106 // sun at the horizon
const zenithRadius = 84 // sun straight overhead (never in Oslo)
const planSize: PlanSize = { halfWidth: 58, halfHeight: 29, gap: 4, balconyDepth: 16 }
const windowHalfLength = 7
const compass = [
  { label: 'N', azimuth: 0 },
  { label: 'Ø', azimuth: 90 },
  { label: 'S', azimuth: 180 },
  { label: 'V', azimuth: 270 },
]

function polar(azimuth: number, radius: number): { x: number; y: number } {
  const radians = (azimuth * Math.PI) / 180
  return { x: Math.sin(radians) * radius, y: -Math.cos(radians) * radius }
}

// Higher sun = closer to the plan. Below the horizon it stays on the horizon ring.
function sunPoint(position: SunPosition): { x: number; y: number } {
  const altitude = Math.min(Math.max(position.altitude, 0), 90)
  return polar(position.azimuth, horizonRadius - ((horizonRadius - zenithRadius) * altitude) / 90)
}

// Separate path segments for each stretch of the day the sun is above the horizon.
function pathSegments(path: SunPosition[]): string[] {
  const segments: string[] = []
  let current: string[] = []
  for (const position of path) {
    if (position.altitude > 0) {
      const { x, y } = sunPoint(position)
      current.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    } else if (current.length > 0) {
      segments.push(current.join(' '))
      current = []
    }
  }
  if (current.length > 0) segments.push(current.join(' '))
  return segments
}

// Figma frame 06, extended: compass, the sun's computed position and path, and each room's window.
// Illustration only, not the apartment's real floor plan.
export function RoomModel({ rooms, selectedRoom, sunPosition, sunPath }: RoomModelProps) {
  const sunUp = sunPosition.altitude > 0
  const sun = sunPoint(sunPosition)
  const windows: Partial<Record<Room, Facing>> = {}
  for (const item of rooms) if (item.facing) windows[item.room] = item.facing
  const placed = layoutRooms(
    windows,
    rooms.map((item) => item.room),
    planSize,
  )
  const stateOf = (room: Room) => rooms.find((item) => item.room === room)

  const sunnyNames = rooms.filter((item) => item.sunny).map((item) => item.label.toLowerCase())
  const description = sunUp
    ? `Solen står i ${facingLabels[nearestFacing(sunPosition.azimuth)]}, ${Math.round(sunPosition.altitude)} grader over horisonten. ${
        sunnyNames.length > 0 ? `Mulig direkte sol i ${sunnyNames.join(', ')}.` : 'Ingen rom har direkte sol.'
      }`
    : 'Solen er under horisonten.'

  return (
    <div className={styles.card}>
      <p className={styles.title}>Astronomisk beregning uten skygge</p>
      <svg className={styles.model} viewBox="-125 -120 250 240" role="img" aria-label={description}>
        <circle r={horizonRadius} className={styles.horizon} />
        {pathSegments(sunPath).map((points) => (
          <polyline key={points.slice(0, 20)} points={points} className={styles.path} />
        ))}

        {placed.map(({ room, box }) => {
          const state = stateOf(room)
          const classes = [
            styles.room,
            state?.sunny ? styles.sunny : '',
            state?.facing ? '' : styles.windowless,
            room === selectedRoom ? styles.selected : '',
          ]
          const centreX = box.x + box.width / 2
          const centreY = box.y + box.height / 2
          const upright = box.height > box.width
          return (
            <g key={room}>
              <rect
                x={box.x}
                y={box.y}
                width={box.width}
                height={box.height}
                rx={3}
                className={classes.join(' ')}
              />
              <text
                x={centreX}
                y={centreY}
                className={styles.roomLabel}
                transform={upright ? `rotate(-90 ${centreX} ${centreY})` : undefined}
              >
                {state?.label}
              </text>
            </g>
          )
        })}

        {sunUp &&
          placed
            .filter(({ room, window }) => window && stateOf(room)?.sunny)
            .map(({ room, window }) => (
              <line
                key={`ray-${room}`}
                x1={sun.x}
                y1={sun.y}
                x2={window?.x}
                y2={window?.y}
                className={styles.ray}
              />
            ))}

        {placed.map(({ room, window }) => {
          if (!window) return null
          const ends = window.vertical
            ? { x1: window.x, x2: window.x, y1: window.y - windowHalfLength, y2: window.y + windowHalfLength }
            : { x1: window.x - windowHalfLength, x2: window.x + windowHalfLength, y1: window.y, y2: window.y }
          return (
            <g key={`window-${room}`}>
              {room === selectedRoom && <line {...ends} className={styles.windowHalo} />}
              <line {...ends} className={stateOf(room)?.sunny ? styles.windowSunny : styles.window} />
            </g>
          )
        })}

        {compass.map(({ label, azimuth }) => {
          const { x, y } = polar(azimuth, horizonRadius)
          return (
            <g key={label}>
              <circle cx={x} cy={y} r={8} className={styles.compassBack} />
              <text x={x} y={y} className={styles.compassLabel}>
                {label}
              </text>
            </g>
          )
        })}

        <circle cx={sun.x} cy={sun.y} r={9} className={sunUp ? styles.sun : styles.sunBelow} />
      </svg>
    </div>
  )
}
