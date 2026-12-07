import { useState } from 'react'
import { ApartmentCard } from '../components/apartments/apartment-card'
import { apartments } from '../data/apartments'
import { sortApartments, sortOptionLabels, type SortOption } from '../lib/sort'
import styles from './apartment-list-screen.module.css'

// Step 3 (Figma frame 03): the list of apartments with sorting.
// TODO: the filter screen (Figma frame 04) is a separate task.
export function ApartmentListScreen() {
  const [sortOption, setSortOption] = useState<SortOption>('priceLowHigh')
  const sorted = sortApartments(apartments, sortOption)

  return (
    <section>
      <h1>Finn din bolig</h1>
      <p className={styles.count}>{sorted.length} boliger</p>
      <div className={styles.controls}>
        <button type="button" className={styles.control} disabled>
          Filtrere
        </button>
        <select
          className={styles.control}
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value as SortOption)}
          aria-label="Sorter boliger"
        >
          {Object.entries(sortOptionLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.list}>
        {sorted.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} />
        ))}
      </div>
    </section>
  )
}
