import { useId } from 'react'
import { getApartmentImage } from '../../lib/apartment-images'
import { facingLabels } from '../../lib/labels'
import { planDirection, sunlightVector, windowEdge } from '../../lib/room-layout'
import { nearestFacing } from '../../lib/solar-position'
import type { Apartment } from '../../types/apartment'
import type { FloorPlan, PlanRoom, PlanWindow, SunPosition } from '../../types/sun'
import styles from './room-model.module.css'

interface RoomModelProps {
  apartment: Apartment
  plan: FloorPlan
  selected?: PlanRoom
  sun: SunPosition
  lit: Set<PlanWindow>
}

export function RoomModel({ apartment, plan, selected, sun, lit }: RoomModelProps) {
  const id = useId()
  const [left, top, right, bottom] = plan.bounds
  const width = right - left
  const height = bottom - top
  const padding = 160
  const viewBox = [left - padding, top - padding, width + 2 * padding, height + 2 * padding].join(' ')
  const { dx, dy } = sunlightVector(apartment, plan, sun)
  const direction = planDirection(apartment, sun)
  // Keep the sun just outside the wall it faces, even on narrower plans.
  const distance = Math.min(
    (width / 2 + padding / 2) / Math.abs(direction.x),
    (height / 2 + padding / 2) / Math.abs(direction.y),
  )
  const x = left + width / 2 + distance * direction.x
  const y = top + height / 2 + distance * direction.y
  const description =
    sun.altitude > 0 ? `Sol i ${facingLabels[nearestFacing(sun.azimuth)]}.` : 'Solen er under horisonten.'

  return (
    <div className={styles.card}>
      <svg
        className={styles.model}
        viewBox={viewBox}
        role="img"
        aria-label={`Plantegning for ${apartment.id}. ${description}`}
      >
        <clipPath id={`${id}-plan`}>
          <rect x={left} y={top} width={width} height={height} />
        </clipPath>
        <image
          href={getApartmentImage(apartment, 'floorPlan')}
          width="2400"
          height="1800"
          clipPath={`url(#${id}-plan)`}
        />
        <rect
          x={left - 80}
          y={top - 80}
          width={width + 160}
          height={height + 160}
          rx="80"
          className={styles.track}
        />
        {plan.rooms.map((room, index) => {
          const muted = selected && room !== selected
          const [centerX, centerY, vertical] = room.center
          const coverWidth = vertical ? 104 : room.label.length * 28
          const openings = room.windows.filter((opening) => lit.has(opening))
          const clip = `${id}-room-${index}`
          return (
            <g key={room.label}>
              <clipPath id={clip}>
                <path d={room.outline} />
              </clipPath>
              {/* Cover the small print before projecting the light and drawing larger labels. */}
              <rect
                className={styles.labelBase}
                x={centerX - coverWidth / 2}
                y={centerY - 26}
                width={coverWidth}
                height={52}
              />
              {openings.length > 0 && (
                <g clipPath={`url(#${clip})`} className={styles.light}>
                  <path d={room.outline} fillOpacity={room.outdoor ? 0.9 : 0.34} />
                  {!room.outdoor &&
                    openings.map((opening) => {
                      const { x1, y1, x2, y2 } = windowEdge(opening)
                      return (
                        <path
                          key={opening.start}
                          d={`M${x1} ${y1} L${x2} ${y2} l${dx} ${dy} L${x1 + dx} ${y1 + dy} Z`}
                        />
                      )
                    })}
                </g>
              )}
              {selected && !muted && <path className={styles.selected} d={room.outline} />}
              {!room.outdoor &&
                openings.map((opening) => (
                  <line key={opening.start} {...windowEdge(opening)} className={styles.litWindow} />
                ))}
              <text
                className={styles.roomLabel}
                transform={`translate(${centerX} ${centerY}) rotate(${vertical ? -90 : 0}) scale(4)`}
              >
                {room.label}
              </text>
              {muted && <path d={room.outline} className={styles.muted} />}
            </g>
          )
        })}
        {sun.altitude > 0 && (
          <g className={styles.sun} transform={`translate(${x} ${y})`}>
            <circle r="37" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 45})`} d="M0 -54 V-68" />
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}
