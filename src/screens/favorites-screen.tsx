import { Link } from 'react-router'
import { ApartmentPhoto } from '../components/apartments/apartment-photo'
import { PrimaryButton } from '../components/ui/primary-button'
import { apartments } from '../data/apartments'
import { formatArea, formatPrice } from '../lib/format'
import { facingLabels } from '../lib/labels'
import { MAX_COMPARE } from '../state/favorites-context'
import { useFavorites } from '../state/use-favorites'
import styles from './favorites-screen.module.css'

// Step 6 (Figma frame 07): saved apartments. Pick up to three to compare.
export function FavoritesScreen() {
  const { favoriteIds, toggleFavorite, isRanked, toggleRanked, rankedIds } = useFavorites()
  const favorites = apartments.filter((apartment) => favoriteIds.includes(apartment.id))

  return (
    <section className={styles.screen}>
      <h1>Dine favoritter</h1>
      <p className={styles.lead}>Velg opptil tre boliger til sammenligning.</p>

      {favorites.length === 0 && (
        <p className={styles.empty}>
          Du har ingen favoritter ennå. Trykk på hjertet på en bolig i <Link to="/boliger">lista</Link>.
        </p>
      )}

      {favorites.map((apartment) => {
        const selected = isRanked(apartment.id)
        const full = !selected && rankedIds.length >= MAX_COMPARE
        return (
          <article key={apartment.id} className={styles.card}>
            <div className={styles.top}>
              <Link to={`/boliger/${apartment.id}`} className={styles.thumbLink}>
                <ApartmentPhoto apartment={apartment} size="thumb" />
              </Link>
              <div className={styles.info}>
                <strong className={styles.id}>{apartment.id}</strong>
                <span>
                  {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)}
                </span>
                <span className={styles.muted}>
                  {apartment.floor}. etasje · {facingLabels[apartment.facing]}
                </span>
                <span className={styles.muted}>{formatPrice(apartment.priceNok)}</span>
              </div>
              <button
                type="button"
                className={styles.remove}
                onClick={() => toggleFavorite(apartment.id)}
                aria-label={`Fjern ${apartment.id} fra favoritter`}
              >
                🗑
              </button>
            </div>
            <p>
              {apartment.sunHoursJune} t direkte sol · Energi {apartment.energyClass}
            </p>
            <p className={styles.note}>Stue, juni · sol og energi er eksempeldata</p>
            <button
              type="button"
              className={selected ? `${styles.select} ${styles.selected}` : styles.select}
              aria-pressed={selected}
              disabled={full}
              onClick={() => toggleRanked(apartment.id)}
            >
              {selected ? 'Valgt til sammenligning' : full ? 'Du har valgt tre' : 'Velg til sammenligning'}
            </button>
          </article>
        )
      })}

      <PrimaryButton to="/sammenlign" disabled={rankedIds.length < 2}>
        Sammenlign valgte boliger →
      </PrimaryButton>
      {rankedIds.length < 2 && favorites.length > 0 && (
        <p className={styles.note}>Velg minst to boliger for å sammenligne.</p>
      )}
    </section>
  )
}
