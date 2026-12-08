import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { RoomModel } from '../components/sun/room-model'
import { RoomSunList } from '../components/sun/room-sun-list'
import { TimeControls } from '../components/sun/time-controls'
import { ChipGroup } from '../components/ui/chip-group'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import { getRoomWindows } from '../data/room-windows'
import { siteLocation } from '../data/site-location'
import { formatArea } from '../lib/format'
import { facingLabels, roomLabels, seasonLabels } from '../lib/labels'
import { formatMinuteOfDay, nearestFacing, totalIntervalMinutes } from '../lib/solar-position'
import {
  formatSeasonDate,
  hasSunAt,
  sunDuration,
  sunEvents,
  sunIntervals,
  sunPath,
  sunPositionAt,
  sunRange,
} from '../lib/sun'
import type { Room, Season } from '../types/apartment'
import type { RoomSunSummary } from '../types/sun'
import styles from './sun-screen.module.css'

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter']
const seasonIcons: Record<Season, string> = { spring: '🌱', summer: '☀', autumn: '🍂', winter: '❄' }
const roomOrder: Room[] = ['livingRoom', 'kitchen', 'bedroom', 'bathroom', 'balcony']

function eventTime(minute: number | null): string {
  return minute === null ? 'ingen' : formatMinuteOfDay(minute)
}

// Step 5 (Figma frame 06): "Følg solen hjem". Season, room and time of day.
// G1 experiment: sun position from SunCalc for an example location, and made-up window directions.
export function SunScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)
  const [season, setSeason] = useState<Season>('summer')
  const [room, setRoom] = useState<Room>('livingRoom')
  const [minute, setMinute] = useState(17 * 60)

  const windows = useMemo(() => (apartment ? getRoomWindows(apartment) : {}), [apartment])
  const roomSummaries = useMemo<RoomSunSummary[]>(
    () =>
      roomOrder
        .filter((value) => windows[value] !== undefined)
        .map((value) => {
          const intervals = sunIntervals(windows, season, value)
          return {
            room: value,
            name: roomLabels[value],
            hasWindows: (windows[value] ?? []).length > 0,
            intervals,
            totalMinutes: totalIntervalMinutes(intervals),
          }
        }),
    [windows, season],
  )

  if (!apartment) {
    return <Link to="/boliger">Fant ikke boligen. Tilbake til lista</Link>
  }

  const selectedRoom = windows[room] !== undefined ? room : 'livingRoom'
  const roomName = roomLabels[selectedRoom]
  const events = sunEvents(season)
  const position = sunPositionAt(season, minute)
  const sunUp = position.altitudeDeg > 0
  const sunnyRooms = roomSummaries
    .map((s) => s.room)
    .filter((value) => hasSunAt(windows, season, value, minute))
  const sunnyNow = sunnyRooms.includes(selectedRoom)
  const time = formatMinuteOfDay(minute)
  const positionText = sunUp
    ? `Sola står i ${facingLabels[nearestFacing(position.azimuthDeg)]} (${Math.round(position.azimuthDeg)}°), ${Math.round(position.altitudeDeg)}° over horisonten.`
    : 'Sola er under horisonten.'
  const sunnyNames = roomSummaries.filter((s) => sunnyRooms.includes(s.room)).map((s) => s.name.toLowerCase())
  const description = `Kompass med plantegning, klokken ${time}. ${positionText} ${
    sunnyNames.length > 0 ? `Mulig direkte sol i: ${sunnyNames.join(', ')}.` : 'Ingen rom har direkte sol nå.'
  }`

  return (
    <section className={styles.screen}>
      <h1>Følg solen hjem</h1>
      <p className={styles.muted}>
        {apartment.id} · {apartment.rooms} rom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
      </p>

      <ChipGroup
        label="Årstid"
        value={season}
        onChange={setSeason}
        options={seasons.map((value) => ({
          value,
          label: (
            <>
              <span aria-hidden="true">{seasonIcons[value]}</span>
              {seasonLabels[value]}
            </>
          ),
        }))}
      />
      <p className={styles.date}>
        Eksempeldag: <strong>{formatSeasonDate(season)}</strong> · {siteLocation.label}
      </p>

      <RoomModel
        windows={windows}
        sunPosition={position}
        sunPath={sunPath(season)}
        sunnyRooms={sunnyRooms}
        selectedRoom={selectedRoom}
        roomNames={roomLabels}
        description={description}
      />
      <ul className={styles.legend} aria-label="Forklaring">
        <li>
          <span className={styles.swatch} aria-hidden="true" /> Mulig direkte sol
        </li>
        <li>
          <span className={styles.windowMark} aria-hidden="true" /> Vindu
        </li>
        <li>
          <span className={styles.rayMark} aria-hidden="true" /> Solstråle
        </li>
      </ul>

      <ChipGroup
        label="Rom"
        value={selectedRoom}
        onChange={setRoom}
        options={roomSummaries.map((s) => ({ value: s.room, label: s.name }))}
      />

      <TimeControls minute={minute} onMinuteChange={setMinute} playFromMinute={events.sunriseMinute ?? 0} />

      <div className={styles.status} aria-live="polite">
        <strong>
          {sunDuration(windows, season, selectedRoom)} mulig direkte sol · {roomName},{' '}
          {seasonLabels[season].toLowerCase()}
        </strong>
        <p>{sunRange(windows, season, selectedRoom)}</p>
        <p>
          Kl. {time}: {positionText}{' '}
          {sunnyNow ? `${roomName} kan få direkte sol nå.` : `${roomName} har ikke direkte sol nå.`}
        </p>
        <p className={styles.events}>
          Soloppgang {eventTime(events.sunriseMinute)} · Solnedgang {eventTime(events.sunsetMinute)} · Høyest{' '}
          {eventTime(events.solarNoonMinute)} ({Math.round(events.maxAltitudeDeg)}°)
        </p>
      </div>

      <RoomSunList rooms={roomSummaries} selectedRoom={selectedRoom} minute={minute} />

      <details className={styles.explain}>
        <summary>Slik leser du modellen</summary>
        <p>
          Kompasset viser hvor sola står sett fra boligen, med nord øverst. Jo nærmere plantegningen sola er,
          jo høyere står den på himmelen. Den stiplede buen er solbanen denne dagen.
        </p>
        <p>
          Et rom blir gult når sola står over horisonten og foran minst ett av vinduene. Det betyr at sola kan
          skinne inn, ikke at hele rommet er opplyst. Rommene er plassert etter hvilken vei vinduene vender,
          ikke etter boligens ekte plantegning.
        </p>
      </details>

      <p className={styles.note}>
        Solforholdene er illustrert ved hjelp av astronomiske beregninger og fiktive boligdata. Skygge fra
        bygninger, terreng og andre hindringer er ikke inkludert.
      </p>
      <p className={styles.note}>
        Soltimene her er beregnet ut fra vindusretning og kan avvike fra eksempeltallene i boliglista. Ingen
        solgaranti.
      </p>
      <SecondaryButton to={`/boliger/${apartment.id}`}>Tilbake til boligen</SecondaryButton>
    </section>
  )
}
