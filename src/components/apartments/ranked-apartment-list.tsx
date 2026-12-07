import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import { ApartmentPhoto } from './apartment-photo'
import styles from './ranked-apartment-list.module.css'

interface RankedApartmentListProps {
  apartments: Apartment[]
}

// The buyer's choices in order (Figma frames 09 and 10: "Din prioritering").
export function RankedApartmentList({ apartments }: RankedApartmentListProps) {
  return (
    <ol className={styles.list}>
      {apartments.map((apartment, index) => (
        <li key={apartment.id} className={styles.item}>
          <span className={styles.place}>{index + 1}</span>
          <ApartmentPhoto apartment={apartment} size="thumb" />
          <div>
            <strong className={styles.id}>{apartment.id}</strong>
            <p className={styles.price}>{formatPrice(apartment.priceNok)}</p>
            <p>
              {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)}
            </p>
            <p>
              {apartment.floor}. etasje · {apartment.sunHoursDecember} t sol, des.
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
