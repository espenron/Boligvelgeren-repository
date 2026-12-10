import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import { ApartmentPhoto } from '../apartments/apartment-photo'
import styles from './ranking-list.module.css'

interface RankingListProps {
  apartments: Apartment[] // in the buyer's order, 1st choice first
  onMoveTo: (apartmentId: string, index: number) => void
  onRemove: (apartmentId: string) => void
}

// Best value among the apartments being ranked, shown in green so differences are visible while ranking.
function isBest(
  apartments: Apartment[],
  apartment: Apartment,
  value: (a: Apartment) => number,
  best: 'low' | 'high',
) {
  const values = apartments.map(value)
  return value(apartment) === (best === 'low' ? Math.min(...values) : Math.max(...values))
}

// The ranking: drag the six-dot handle up or down (or use the arrow keys on it).
export function RankingList({ apartments, onMoveTo, onRemove }: RankingListProps) {
  const items = useRef(new Map<string, HTMLLIElement>())
  const start = useRef(0)
  const [drag, setDrag] = useState<{ id: string; offset: number } | null>(null)

  function onPointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {
    event.currentTarget.setPointerCapture(event.pointerId)
    start.current = event.clientY
    setDrag({ id, offset: 0 })
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag) return
    let offset = event.clientY - start.current
    const index = apartments.findIndex((apartment) => apartment.id === drag.id)
    const neighbour = apartments[offset > 0 ? index + 1 : index - 1]
    const self = items.current.get(drag.id)
    const other = neighbour && items.current.get(neighbour.id)
    if (self && other) {
      // Distance between the two rows. offsetTop ignores the drag transform.
      const step = Math.abs(other.offsetTop - self.offsetTop)
      if (Math.abs(offset) > step / 2) {
        const direction = offset > 0 ? 1 : -1
        onMoveTo(drag.id, index + direction)
        start.current += direction * step
        offset -= direction * step
      }
    }
    setDrag({ id: drag.id, offset })
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string, index: number) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      onMoveTo(id, index + (event.key === 'ArrowUp' ? -1 : 1))
    }
  }

  return (
    <ol className={styles.list}>
      {apartments.map((apartment, index) => {
        const dragged = drag?.id === apartment.id
        const best = (value: (a: Apartment) => number, kind: 'low' | 'high') =>
          isBest(apartments, apartment, value, kind) ? styles.best : undefined
        return (
          <li
            key={apartment.id}
            ref={(element) => {
              if (element) items.current.set(apartment.id, element)
              else items.current.delete(apartment.id)
            }}
            className={dragged ? `${styles.item} ${styles.dragged}` : styles.item}
            style={dragged ? { transform: `translateY(${drag.offset}px)` } : undefined}
          >
            <span className={styles.place}>{index + 1}</span>
            <ApartmentPhoto apartment={apartment} size="thumb" />
            <div className={styles.info}>
              <Link to={`/boliger/${apartment.id}`} className={styles.title}>
                {apartment.id} ·{' '}
                <span className={best((a) => a.priceNok, 'low')}>{formatPrice(apartment.priceNok)}</span>
              </Link>
              <p className={styles.facts}>
                <span className={best((a) => a.areaM2, 'high')}>{formatArea(apartment.areaM2)}</span>
                <span className={best((a) => a.bedrooms, 'high')}>{apartment.bedrooms} sov.</span>
                <span className={best((a) => a.sunHoursJune, 'high')}>{apartment.sunHoursJune} t sol</span>
              </p>
              <button type="button" className={styles.remove} onClick={() => onRemove(apartment.id)}>
                Fjern
              </button>
            </div>
            <button
              type="button"
              className={styles.handle}
              aria-label={`Flytt ${apartment.id}, nå nummer ${index + 1}. Dra, eller bruk piltastene`}
              onPointerDown={(event) => onPointerDown(event, apartment.id)}
              onPointerMove={onPointerMove}
              onPointerUp={() => setDrag(null)}
              onPointerCancel={() => setDrag(null)}
              onKeyDown={(event) => onKeyDown(event, apartment.id, index)}
            >
              {Array.from({ length: 6 }, (_, dot) => (
                <span key={dot} className={styles.dot} />
              ))}
            </button>
          </li>
        )
      })}
    </ol>
  )
}
