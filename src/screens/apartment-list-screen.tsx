import { useState } from 'react'
import { Link } from 'react-router'
import { ApartmentCard } from '../components/apartments/apartment-card'
import { SortSheet } from '../components/filters/sort-sheet'
import { apartments } from '../data/apartments'
import { countActiveFilters, filterApartments } from '../lib/filter'
import { sortApartments, sortOptionLabels } from '../lib/sort'
import { useSearch } from '../state/use-search'
import styles from './apartment-list-screen.module.css'

// Step 3 (Figma frames 03, 03b, 03c): the apartment list with filter and sorting.
export function ApartmentListScreen() {
  const { filters, sortOption } = useSearch()
  const [sortOpen, setSortOpen] = useState(false)
  const shown = sortApartments(filterApartments(apartments, filters), sortOption)
  const activeFilters = countActiveFilters(filters)

  return (
    <section>
      <h1>Finn din bolig</h1>
      <p className={styles.count}>{shown.length} boliger</p>
      <div className={styles.controls}>
        <Link to="/boliger/filter" className={styles.control}>
          Filtrere{activeFilters > 0 ? ` (${activeFilters})` : ''}
        </Link>
        <button type="button" className={styles.control} onClick={() => setSortOpen(true)}>
          {sortOptionLabels[sortOption]}
        </button>
      </div>
      {shown.length === 0 ? (
        <p>Ingen boliger passer filteret. Prøv å nullstille noen av valgene.</p>
      ) : (
        <div className={styles.list}>
          {shown.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      )}
      <SortSheet open={sortOpen} onClose={() => setSortOpen(false)} />
    </section>
  )
}
