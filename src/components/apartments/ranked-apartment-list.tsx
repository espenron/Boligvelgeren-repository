import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import { ApartmentPhoto } from './apartment-photo'
import styles from './ranked-apartment-list.module.css'

interface RankedApartmentListProps {
  apartments: Apartment[]
}

// The buyer's choices in order (Figma frames 09 and 10: "Din prioritering"). Compact, so Send and Kvittering fit one screen.
export function RankedApartmentList({ apartments }: RankedApartmentListProps) {
  return (
    <ol className={styles.list}>
      {apartments.map((apartment, index) => (
        <li key={apartment.id} className={styles.item}>
          <span className={styles.place}>{index + 1}</span>
          <ApartmentPhoto apartment={apartment} size="thumb" />
          <div>
            <strong>
              {apartment.id} · {formatPrice(apartment.priceNok)}
            </strong>
            <p className={styles.facts}>
              {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
