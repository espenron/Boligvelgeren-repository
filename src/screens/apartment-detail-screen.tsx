import { useState } from 'react'
import { InfoPanel } from '../components/ui/info-panel'
import { apartmentVisuals } from '../data/apartment-visuals'
import { ActionFooter } from '../components/ui/action-footer'
import { Link, useParams } from 'react-router'
import { ApartmentInfo } from '../components/apartments/apartment-info'
import { ApartmentGallery } from '../components/apartments/apartment-gallery'
import type { GalleryRoom } from '../lib/apartment-gallery'
import { PrimaryButton } from '../components/ui/primary-button'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import { areaInfo } from '../data/area'
import { formatArea, formatPrice } from '../lib/format'
import { facingLabels, outdoorLabels } from '../lib/labels'
import { MAX_FAVORITES } from '../state/favorites-context'
import { useFavorites } from '../state/use-favorites'
import styles from './apartment-detail-screen.module.css'

// Step 4 (Figma frame 05): the page for one apartment.
export function ApartmentDetailScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)
  const { isFavorite, toggleFavorite, canAddFavorite } = useFavorites()
  const [selection, setSelection] = useState<{ apartmentId: string; room: GalleryRoom }>({
    apartmentId,
    room: 'livingRoom',
  })
  const room = selection.apartmentId === apartmentId ? selection.room : 'livingRoom'

  if (!apartment) {
    return (
      <section>
        <p>Fant ikke boligen.</p>
        <Link to="/boliger">Tilbake til lista</Link>
      </section>
    )
  }

  const facts = [
    ['Areal', formatArea(apartment.areaM2)],
    ['Soverom', String(apartment.bedrooms)],
    ['Bad', String(apartment.bathrooms)],
    ['Sol, juni', `${apartment.sunHoursJune} t`],
    ['Sol, des.', `${apartment.sunHoursDecember} t`],
    ['Energi', apartment.energyClass],
  ]

  return (
    <section className={styles.screen}>
      <ApartmentGallery
        key={apartment.id}
        apartment={apartment}
        room={room}
        onChange={(nextRoom) => setSelection({ apartmentId, room: nextRoom })}
      />
      <h1>{apartment.id}</h1>
      <p>
        {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
      </p>
      <p className={styles.muted}>
        Stue mot {facingLabels[apartment.facing]}
        {apartment.outdoor !== 'none' ? ` · ${outdoorLabels[apartment.outdoor]}` : ''}
      </p>
      <p className={styles.price}>{formatPrice(apartment.priceNok)}</p>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <InfoPanel label="Om bildene og utsikten" variant="link">
        <p>{apartmentVisuals[apartment.id]?.view}</p>
        <p>
          Bildene er illustrasjoner. Kjøkken, soverom og bad er felles for boligtypen. Plantegningene har
          antatt romplassering. Retningene kan avvike fra eksempeldataene.
        </p>
      </InfoPanel>
      <p className={styles.muted}>Bilder, sol og energi er eksempeldata.</p>
      <ApartmentInfo summary={apartment.summary} area={areaInfo} />
      <ActionFooter>
        <SecondaryButton to={`/boliger/${apartment.id}/sol`}>☀ Følg solen hjem</SecondaryButton>
        <PrimaryButton compact onClick={() => toggleFavorite(apartment.id)}>
          {isFavorite(apartment.id) ? 'Fjern favorittmerke' : 'Legg til i favoritter'}
        </PrimaryButton>
        {/* The button does nothing when the list is full, so say why. */}
        {!isFavorite(apartment.id) && !canAddFavorite && (
          <p className={styles.muted} role="status">
            Du har valgt {MAX_FAVORITES} boliger. Fjern en av dem for å legge til denne.
          </p>
        )}
      </ActionFooter>
    </section>
  )
}
