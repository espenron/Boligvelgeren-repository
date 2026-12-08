import { useMemo } from 'react'
import { layoutRooms, sunPoint, windowOnWall } from '../../lib/room-layout'
import { sunFacesWindow } from '../../lib/solar-position'
import type { Room } from '../../types/apartment'
import type { DaySunSample, RoomWindows, SunPosition } from '../../types/sun'
import styles from './room-model.module.css'

interface RoomModelProps {
  windows: RoomWindows
  sunPosition: SunPosition
  sunPath: DaySunSample[]
  sunnyRooms: Room[]
  selectedRoom: Room
  roomNames: Partial<Record<Room, string>>
  description: string // screen reader summary of what the model shows
}

interface RayTarget {
  key: string
  x: number
  y: number
}

// SVG sizes (user units, viewBox is 360 × 360 around 0,0)
const HORIZON_RADIUS = 152
const ZENITH_RADIUS = 116 // sun at 90° would be drawn here, just outside the plan
const PLAN_HALF = 78
const BALCONY_DEPTH = 20
const WINDOW_LENGTH = 22
const compassLabels = [
  { label: 'N', azimuth: 0 },
  { label: 'Ø', azimuth: 90 },
  { label: 'S', azimuth: 180 },
  { label: 'V', azimuth: 270 },
]

// Figma frame 06, developed further (G1): a compass with the sun's real position (SunCalc) around a
// schematic floor plan. North is up, east is right. Rooms where the sun can reach a window turn yellow.
export function RoomModel({
  windows,
  sunPosition,
  sunPath,
  sunnyRooms,
  selectedRoom,
  roomNames,
  description,
}: RoomModelProps) {
  const placedRooms = useMemo(() => layoutRooms(windows, PLAN_HALF, BALCONY_DEPTH), [windows])
  const pathData = useMemo(() => {
    const points = sunPath
      .filter((sample) => sample.position.altitudeDeg > 0)
      .map((sample) =>
        sunPoint(sample.position.azimuthDeg, sample.position.altitudeDeg, HORIZON_RADIUS, ZENITH_RADIUS),
      )
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  }, [sunPath])

  const sunUp = sunPosition.altitudeDeg > 0
  const sun = sunPoint(sunPosition.azimuthDeg, sunPosition.altitudeDeg, HORIZON_RADIUS, ZENITH_RADIUS)
  // Selected room last, so its outline is drawn on top
  const orderedRooms = [...placedRooms].sort(
    (a, b) => Number(a.room === selectedRoom) - Number(b.room === selectedRoom),
  )

  return (
    <div className={styles.card}>
      <p className={styles.title}>Rommodell · eksempel</p>
      <svg className={styles.svg} viewBox="-180 -180 360 360" role="img" aria-label={description}>
        <circle r={HORIZON_RADIUS} className={styles.horizon} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((azimuth) => {
          const inner = azimuth % 90 === 0 ? HORIZON_RADIUS - 8 : HORIZON_RADIUS - 4
          const rad = (azimuth * Math.PI) / 180
          return (
            <line
              key={azimuth}
              x1={inner * Math.sin(rad)}
              y1={-inner * Math.cos(rad)}
              x2={HORIZON_RADIUS * Math.sin(rad)}
              y2={-HORIZON_RADIUS * Math.cos(rad)}
              className={styles.tick}
            />
          )
        })}
        {compassLabels.map(({ label, azimuth }) => {
          const rad = (azimuth * Math.PI) / 180
          return (
            <text
              key={label}
              x={166 * Math.sin(rad)}
              y={-166 * Math.cos(rad)}
              className={styles.compassLabel}
              dominantBaseline="central"
            >
              {label}
            </text>
          )
        })}

        {pathData && <path d={pathData} className={styles.path} />}

        <rect
          x={-PLAN_HALF}
          y={-PLAN_HALF}
          width={PLAN_HALF * 2}
          height={PLAN_HALF * 2}
          className={styles.floor}
        />

        {sunUp &&
          placedRooms
            .filter(({ room }) => sunnyRooms.includes(room))
            .flatMap<RayTarget>(({ room, rect, outdoor }) =>
              outdoor
                ? [{ key: room, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }]
                : (windows[room] ?? [])
                    .filter((facing) => sunFacesWindow(sunPosition, facing))
                    .map((facing) => ({
                      key: `${room}-${facing}`,
                      ...windowOnWall(rect, facing, WINDOW_LENGTH),
                    })),
            )
            .map((target) => (
              <line
                key={target.key}
                x1={sun.x}
                y1={sun.y}
                x2={target.x}
                y2={target.y}
                className={styles.ray}
              />
            ))}

        {orderedRooms.map(({ room, rect, outdoor }) => {
          const classes = [
            styles.room,
            outdoor ? styles.outdoor : '',
            sunnyRooms.includes(room) ? styles.sunny : '',
            room === selectedRoom ? styles.selected : '',
          ]
          const cx = rect.x + rect.width / 2
          const cy = rect.y + rect.height / 2
          return (
            <g key={room}>
              <rect {...rect} className={classes.join(' ')} />
              <text
                x={cx}
                y={cy}
                className={styles.roomLabel}
                dominantBaseline="central"
                transform={rect.height > rect.width * 1.5 ? `rotate(-90 ${cx} ${cy})` : undefined}
              >
                {roomNames[room]}
              </text>
            </g>
          )
        })}

        {placedRooms
          .filter(({ outdoor }) => !outdoor)
          .flatMap(({ room, rect }) =>
            (windows[room] ?? []).map((facing) => {
              const wall = windowOnWall(rect, facing, WINDOW_LENGTH)
              return (
                <line
                  key={`${room}-${facing}`}
                  x1={wall.x1}
                  y1={wall.y1}
                  x2={wall.x2}
                  y2={wall.y2}
                  className={styles.window}
                />
              )
            }),
          )}

        <circle cx={sun.x} cy={sun.y} r="11" className={sunUp ? styles.sun : styles.sunDown} />
      </svg>
    </div>
  )
}
