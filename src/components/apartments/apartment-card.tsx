import { Link } from 'react-router'
import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import { ApartmentIllustration } from './apartment-illustration'
import { FavoriteButton } from './favorite-button'
import styles from './apartment-card.module.css'

interface ApartmentCardProps {
  apartment: Apartment
}

// One card in the apartment list (Figma frame 03). Links to the apartment page.
export function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <Link to={`/boliger/${apartment.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <ApartmentIllustration apartmentId={apartment.id} sunHoursJune={apartment.sunHoursJune} />
        <FavoriteButton apartmentId={apartment.id} />
      </div>
      <div className={styles.body}>
        <strong className={styles.title}>
          {apartment.id} · {formatPrice(apartment.priceNok)}
        </strong>
        <span>
          {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
        </span>
        <span>
          {apartment.sunHoursJune} t direkte sol · Energi {apartment.energyClass}
        </span>
        <span className={styles.note}>Stue, juni · sol og energi er eksempeldata</span>
      </div>
    </Link>
  )
}
