import { Link } from 'react-router'
import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import { ApartmentPhoto } from './apartment-photo'
import { FavoriteButton } from './favorite-button'
import styles from './apartment-card.module.css'

interface ApartmentCardProps {
  apartment: Apartment
}

// One row in the apartment list: photo, key figures and the heart. Big enough photo to see the living room; about 4 fit on one screen.
// The whole row links to the apartment page; the heart is a separate button.
export function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <div className={styles.card}>
      <Link to={`/boliger/${apartment.id}`} className={styles.link}>
        <ApartmentPhoto apartment={apartment} size="thumb" />
        <div className={styles.body}>
          <strong>
            {apartment.id} · {formatPrice(apartment.priceNok)}
          </strong>
          <span>
            {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etg.
          </span>
          <span className={styles.sun}>
            ☀ {apartment.sunHoursJune} t sol i juni · Energi {apartment.energyClass}
          </span>
        </div>
      </Link>
      <div className={styles.heart}>
        <FavoriteButton apartmentId={apartment.id} />
      </div>
    </div>
  )
}
