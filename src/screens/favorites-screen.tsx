import { ApartmentCard } from '../components/apartments/apartment-card'
import { apartments } from '../data/apartments'
import { useFavorites } from '../state/use-favorites'
import styles from './apartment-list-screen.module.css'

// Step 7 (Figma frame 07): the saved apartments. TODO: the sun comparison from the sketch.
export function FavoritesScreen() {
  const { favoriteIds } = useFavorites()
  const favorites = apartments.filter((apartment) => favoriteIds.includes(apartment.id))

  return (
    <section>
      <h1>Favoritter</h1>
      <p className={styles.count}>
        {favorites.length === 0
          ? 'Trykk på hjertet på en bolig for å lagre den.'
          : `${favorites.length} lagret`}
      </p>
      <div className={styles.list}>
        {favorites.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} />
        ))}
      </div>
    </section>
  )
}
