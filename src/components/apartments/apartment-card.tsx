import { Link } from 'react-router'
import { formatArea, formatPrice } from '../../lib/format'
import { sunTypeLabels } from '../../lib/labels'
import type { Apartment } from '../../types/apartment'
import styles from './apartment-card.module.css'

interface ApartmentCardProps {
  apartment: Apartment
}

// One row in the apartment list. Links to the apartment page.
export function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <Link to={`/boliger/${apartment.id}`} className={styles.card}>
      <strong>{apartment.id}</strong>
      <span>
        {apartment.floor}. etasje · {formatArea(apartment.areaM2)} · {apartment.rooms} rom
      </span>
      <span>{formatPrice(apartment.priceNok)}</span>
      <span className={styles.sun}>
        {sunTypeLabels[apartment.sunType]} · {apartment.sunHoursJune} t i juni
      </span>
    </Link>
  )
}
