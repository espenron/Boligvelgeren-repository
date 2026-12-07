import { hasSunAt } from '../../lib/sun'
import type { Apartment, Room, Season } from '../../types/apartment'
import styles from './room-model.module.css'

interface RoomModelProps {
  apartment: Apartment
  season: Season
  hour: number
  selectedRoom: Room
}

const layout: { room: Room; label: string; area: string }[] = [
  { room: 'livingRoom', label: 'Stue', area: 'living' },
  { room: 'kitchen', label: 'Kjøkken', area: 'kitchen' },
  { room: 'bedroom', label: 'Soverom', area: 'bedroom' },
  { room: 'balcony', label: 'Balkong', area: 'balcony' },
]

// Figma frame 06: a simple room model where rooms with direct sun turn yellow.
// Illustration only, not the apartment's real floor plan.
export function RoomModel({ apartment, season, hour, selectedRoom }: RoomModelProps) {
  const sunProgress = Math.min(Math.max((hour - 5) / 17, 0), 1)

  return (
    <div className={styles.card}>
      <p className={styles.title}>Rommodell · eksempel</p>
      <svg className={styles.arc} viewBox="0 0 300 50" aria-hidden="true">
        <path d="M 10 45 Q 150 -15 290 45" className={styles.path} />
        <circle
          cx={10 + sunProgress * 280}
          cy={45 - Math.sin(sunProgress * Math.PI) * 30}
          r="7"
          className={styles.sun}
        />
      </svg>
      <div className={styles.plan}>
        {layout.map(({ room, label, area }) => {
          const sunny = hasSunAt(apartment, season, room, hour)
          const classes = [
            styles.room,
            styles[area],
            sunny ? styles.sunny : '',
            room === selectedRoom ? styles.selected : '',
          ]
          return (
            <div key={room} className={classes.join(' ')}>
              {label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
