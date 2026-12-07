import { ApartmentCard } from '../components/apartments/apartment-card'
import { apartments } from '../data/apartments'
import styles from './apartment-list-screen.module.css'

// Step 4: the list of apartments, most sun first.
export function ApartmentListScreen() {
  const sorted = [...apartments].sort((a, b) => b.sunHoursJune - a.sunHoursJune)

  return (
    <section>
      <h2>Finn din bolig</h2>
      <p>{sorted.length} boliger · mest sol først</p>
      <div className={styles.list}>
        {sorted.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} />
        ))}
      </div>
    </section>
  )
}
