import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { RoomModel } from '../components/sun/room-model'
import { ChipGroup } from '../components/ui/chip-group'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import { formatArea } from '../lib/format'
import { roomLabels, seasonLabels } from '../lib/labels'
import { hasSunAt, sunHours, sunRange } from '../lib/sun'
import type { Room, Season } from '../types/apartment'
import styles from './sun-screen.module.css'

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter']
const seasonIcons: Record<Season, string> = { spring: '🌱', summer: '☀', autumn: '🍂', winter: '❄' }
const rooms: Room[] = ['livingRoom', 'kitchen', 'bedroom', 'balcony']
const quickHours = [9, 12, 17, 20]

function formatHour(hour: number): string {
  return `${String(hour).padStart(2, '0')}.00`
}

// Step 5 (Figma frame 06): "Følg solen hjem". Season, room and time of day.
// Testers struggled with the slider on mobile, so the quick buttons are always there too.
export function SunScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)
  const [season, setSeason] = useState<Season>('summer')
  const [room, setRoom] = useState<Room>('livingRoom')
  const [hour, setHour] = useState(17)

  if (!apartment) {
    return <Link to="/boliger">Fant ikke boligen. Tilbake til lista</Link>
  }

  const sunny = hasSunAt(apartment, season, room, hour)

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

      <RoomModel apartment={apartment} season={season} hour={hour} selectedRoom={room} />
      <p className={styles.legend}>
        <span className={styles.swatch} aria-hidden="true" /> Gult viser direkte sol i rommodellen
      </p>

      <ChipGroup
        label="Rom"
        value={room}
        onChange={setRoom}
        options={rooms.map((value) => ({ value, label: roomLabels[value] }))}
      />

      <div className={styles.timeHeader}>
        <strong>Klokkeslett</strong>
        <strong>{formatHour(hour)}</strong>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={5}
        max={23}
        value={hour}
        onChange={(event) => setHour(Number(event.target.value))}
        aria-label="Klokkeslett"
      />
      <ChipGroup
        label="Velg klokkeslett"
        value={quickHours.includes(hour) ? hour : -1}
        onChange={setHour}
        options={quickHours.map((value) => ({ value, label: formatHour(value) }))}
      />
      <p className={styles.muted}>Dra håndtaket, eller trykk på klokkeslettet.</p>

      <div className={styles.status}>
        <strong>
          {sunHours(apartment, season, room)} t direkte sol · {roomLabels[room]},{' '}
          {seasonLabels[season].toLowerCase()}
        </strong>
        <p>{sunRange(apartment, season, room)}</p>
        <p>
          {sunny
            ? `Valgt rom har direkte sol kl. ${formatHour(hour)}.`
            : `Ikke direkte sol i valgt rom kl. ${formatHour(hour)}.`}
        </p>
      </div>

      <p className={styles.note}>
        Illustrasjonsmodell, ikke boligens plantegning. Romplassering og soltid er eksempeldata.
      </p>
      <SecondaryButton to={`/boliger/${apartment.id}`}>Tilbake til boligen</SecondaryButton>
    </section>
  )
}
