import { MINUTES_PER_DAY, formatDuration, formatMinuteOfDay } from '../../lib/solar-position'
import type { Room } from '../../types/apartment'
import type { RoomSunSummary } from '../../types/sun'
import styles from './room-sun-list.module.css'

interface RoomSunListProps {
  rooms: RoomSunSummary[]
  selectedRoom: Room
  minute: number
}

function percent(minute: number): string {
  return `${(minute / MINUTES_PER_DAY) * 100}%`
}

// Possible direct sun per room through the chosen day, as a 24-hour bar. The line marks the chosen time.
export function RoomSunList({ rooms, selectedRoom, minute }: RoomSunListProps) {
  return (
    <ul className={styles.list} aria-label="Mulig direkte sol per rom gjennom dagen">
      {rooms.map(({ room, name, hasWindows, intervals, totalMinutes }) => (
        <li key={room} className={room === selectedRoom ? `${styles.row} ${styles.selected}` : styles.row}>
          <div className={styles.text}>
            <strong>{name}</strong>
            <span>{hasWindows ? formatDuration(totalMinutes) : 'Ingen vinduer'}</span>
          </div>
          <div className={styles.bar} aria-hidden="true">
            {intervals.map((interval) => (
              <span
                key={interval.startMinute}
                className={styles.sun}
                style={{
                  left: percent(interval.startMinute),
                  width: percent(interval.endMinute - interval.startMinute),
                }}
              />
            ))}
            <span className={styles.now} style={{ left: percent(minute) }} />
          </div>
          <span className={styles.visuallyHidden}>
            {intervals.length > 0
              ? intervals
                  .map((i) => `${formatMinuteOfDay(i.startMinute)} til ${formatMinuteOfDay(i.endMinute)}`)
                  .join(', ')
              : 'Ingen mulig direkte sol'}
          </span>
        </li>
      ))}
    </ul>
  )
}
