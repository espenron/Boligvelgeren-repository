import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { RoomModel } from '../components/sun/room-model'
import { TimeControls } from '../components/sun/time-controls'
import { YearOverview } from '../components/sun/year-overview'
import { ChipGroup } from '../components/ui/chip-group'
import { ActionFooter } from '../components/ui/action-footer'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import { solarSite } from '../data/solar-site'
import { facingLabels, outdoorLabels, roomLabels } from '../lib/labels'
import { nearestFacing, sunPositionAt, type SunDay } from '../lib/solar-position'
import {
  apartmentRooms,
  formatClock,
  formatDuration,
  formatExampleDate,
  getSunDay,
  hasSunAt,
  monthName,
  roomWindow,
  sunHours,
  sunRange,
  yearlySunHours,
} from '../lib/sun'
import type { Apartment, Room } from '../types/apartment'
import type { Month, RoomSunState } from '../types/sun'
import styles from './sun-screen.module.css'

const quickMinutes = [9, 12, 17, 20].map((hour) => ({ value: hour * 60, label: formatClock(hour * 60) }))
const lastMinute = 23 * 60 + 55
const playStepMinutes = 10
const playIntervalMs = 120

function roomName(apartment: Apartment, room: Room): string {
  return room === 'balcony' ? outdoorLabels[apartment.outdoor] : roomLabels[room]
}

function sunEventsText(sunDay: SunDay): string {
  if (sunDay.alwaysUp) return 'Solen går ikke ned denne dagen'
  if (sunDay.alwaysDown) return 'Solen står ikke opp denne dagen'
  const rise = sunDay.sunriseMinute === null ? '–' : formatClock(sunDay.sunriseMinute)
  const set = sunDay.sunsetMinute === null ? '–' : formatClock(sunDay.sunsetMinute)
  return `Soloppgang ${rise} · Solnedgang ${set}`
}

// Step 5 (Figma frame 06): "Følg solen hjem". Month, room and time of day.
// Sun position from SunCalc for an example location in Oslo (PBI G1), per room through the year (PBI D2).
export function SunScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)
  const [month, setMonth] = useState<Month>(6)
  const [room, setRoom] = useState<Room>('livingRoom')
  const [minute, setMinute] = useState(17 * 60)
  const [playing, setPlaying] = useState(false)
  const isPlaying = playing && minute < lastMinute

  // Play: move the clock forward until the end of the day. Cleared on pause and unmount.
  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setMinute((current) => Math.min(current + playStepMinutes, lastMinute))
    }, playIntervalMs)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  if (!apartment) {
    return (
      <section>
        <p>Fant ikke boligen.</p>
        <Link to="/boliger">Tilbake til lista</Link>
      </section>
    )
  }

  const sunDay = getSunDay(month)
  const sunPosition = sunPositionAt(sunDay.day, minute, solarSite)
  const rooms = apartmentRooms(apartment)
  const roomStates: RoomSunState[] = rooms.map((value) => ({
    room: value,
    label: roomName(apartment, value),
    facing: roomWindow(apartment, value),
    sunny: hasSunAt(apartment, month, value, minute),
  }))
  const choosableRooms = rooms.filter((value) => value !== 'bathroom')
  const selected = roomStates.find((item) => item.room === room) ?? roomStates[0]
  const time = formatClock(minute)

  // Same bar scale for every room, so switching rooms compares fairly.
  const yearByRoom = rooms.map((value) => yearlySunHours(apartment, value))
  const maxHours = Math.max(...yearByRoom.flat().map((item) => item.hours))
  const yearBars = yearlySunHours(apartment, selected.room).map((item) => ({
    ...item,
    shortLabel: monthName(item.month, 'short'),
    longLabel: monthName(item.month),
    valueLabel: formatDuration(item.hours),
  }))

  function changeMinute(value: number) {
    setPlaying(false)
    setMinute(value)
  }

  function togglePlay() {
    if (isPlaying) {
      setPlaying(false)
      return
    }
    if (minute >= lastMinute) setMinute(0)
    setPlaying(true)
  }

  let nowText = `Mulig direkte sol gjennom vinduet kl. ${time}.`
  if (!selected.facing) nowText = 'Rommet har ikke vindu.'
  else if (sunPosition.altitude <= 0) nowText = `Solen er under horisonten kl. ${time}.`
  else if (!selected.sunny) nowText = `Solen står ikke foran vinduet kl. ${time}.`

  return (
    <section className={styles.screen}>
      <h1>
        Følg solen hjem <span className={styles.muted}>· {apartment.id}</span>
      </h1>
      <YearOverview
        title={`Mulig direkte sol per måned · ${selected.label}`}
        bars={yearBars}
        maxHours={maxHours}
        selectedMonth={month}
        onSelect={setMonth}
      />
      <p className={styles.note}>
        Eksempeldag: {formatExampleDate(month)} · {sunEventsText(sunDay)}
      </p>

      <RoomModel
        rooms={roomStates}
        selectedRoom={selected.room}
        sunPosition={sunPosition}
        sunPath={sunDay.samples}
      />

      <ChipGroup
        label="Rom"
        value={selected.room}
        onChange={setRoom}
        options={choosableRooms.map((value) => ({ value, label: roomName(apartment, value) }))}
      />

      <TimeControls
        minute={minute}
        timeLabel={time}
        quickMinutes={quickMinutes}
        lastMinute={lastMinute}
        isPlaying={isPlaying}
        onMinuteChange={changeMinute}
        onTogglePlay={togglePlay}
      />

      <div className={styles.status} aria-live="polite">
        <strong>
          {formatDuration(sunHours(apartment, month, selected.room))} mulig direkte sol · {selected.label},{' '}
          {monthName(month)}
        </strong>
        <p>
          {selected.facing ? `Vindu mot ${facingLabels[selected.facing]}. ` : ''}
          {sunRange(apartment, month, selected.room)}
        </p>
        <p>{nowText}</p>
        {sunPosition.altitude > 0 && (
          <p className={styles.note}>
            Solen kl. {time}: {Math.round(sunPosition.altitude)}° over horisonten, i{' '}
            {facingLabels[nearestFacing(sunPosition.azimuth)]} ({Math.round(sunPosition.azimuth)}°)
          </p>
        )}
      </div>

      <p className={styles.legend}>
        <span className={styles.swatch} aria-hidden="true" /> Gult = solen står foran vinduet (mulig direkte
        sol). Streken på veggen er vinduet. Illustrasjon, ikke plantegning.
      </p>
      <p className={styles.note}>
        Solforholdene er illustrert ved hjelp av astronomiske beregninger og fiktive boligdata. Skygge fra
        bygninger, terreng og andre hindringer er ikke inkludert.
      </p>
      <ActionFooter>
        <SecondaryButton to={`/boliger/${apartment.id}`}>Tilbake til boligen</SecondaryButton>
      </ActionFooter>
    </section>
  )
}
