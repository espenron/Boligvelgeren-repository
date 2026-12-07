import { Link, useParams } from 'react-router'
import { ApartmentIllustration } from '../components/apartments/apartment-illustration'
import { PrimaryButton } from '../components/ui/primary-button'
import { getApartmentById } from '../data/apartments'
import { formatArea, formatPrice } from '../lib/format'
import { useFavorites } from '../state/use-favorites'
import styles from './apartment-detail-screen.module.css'

// Step 5 (Figma frame 05): the page for one apartment.
// TODO: room chips (Stue/Kjøkken/Soverom/Bad) and the link to "Følg solen hjem" (frame 06).
export function ApartmentDetailScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)
  const { isFavorite, toggleFavorite } = useFavorites()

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
      <ApartmentIllustration apartmentId={apartment.id} sunHoursJune={apartment.sunHoursJune} />
      <h1>{apartment.id}</h1>
      <p>
        {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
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
      <p className={styles.note}>Sol og energi er eksempeldata.</p>
      <PrimaryButton onClick={() => toggleFavorite(apartment.id)}>
        {isFavorite(apartment.id) ? 'Fjern favorittmerke' : 'Legg til i favoritter'}
      </PrimaryButton>
    </section>
  )
}
