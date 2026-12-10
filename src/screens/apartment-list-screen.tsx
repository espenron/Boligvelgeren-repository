import { useState } from 'react'
import { ApartmentCard } from '../components/apartments/apartment-card'
import { FavoritesBar } from '../components/favorites/favorites-bar'
import { FilterBar, type FilterBarItem } from '../components/filters/filter-bar'
import { FilterSheet, type FilterKey } from '../components/filters/filter-sheet'
import { SortSheet } from '../components/filters/sort-sheet'
import { apartments } from '../data/apartments'
import { countActiveFilters, countWith, filterApartments } from '../lib/filter'
import { priceRangeLabels } from '../lib/labels'
import { sortApartments, sortOptionLabels } from '../lib/sort'
import { MAX_FAVORITES, MIN_TO_RANK } from '../state/favorites-context'
import { useFavorites } from '../state/use-favorites'
import { useSearch } from '../state/use-search'
import { emptyFilters, type Filters } from '../types/filters'
import styles from './apartment-list-screen.module.css'

function filterBarItems(filters: Filters): FilterBarItem<FilterKey>[] {
  const [firstRange] = filters.priceRanges
  const moreCount =
    countActiveFilters(filters) -
    [filters.priceRanges.length > 0, filters.minBedrooms > 0, filters.minSunHours > 0].filter(Boolean).length
  return [
    {
      key: 'price',
      label:
        filters.priceRanges.length === 1 && firstRange
          ? priceRangeLabels[firstRange]
          : filters.priceRanges.length > 1
            ? `Pris (${filters.priceRanges.length})`
            : 'Pris',
      active: filters.priceRanges.length > 0,
    },
    {
      key: 'bedrooms',
      label: filters.minBedrooms > 0 ? `Soverom: ${filters.minBedrooms}+` : 'Soverom',
      active: filters.minBedrooms > 0,
    },
    {
      key: 'sun',
      label: filters.minSunHours > 0 ? `Sol: ${filters.minSunHours}+ t` : 'Sol',
      active: filters.minSunHours > 0,
    },
    {
      key: 'more',
      label: moreCount > 0 ? `Flere filtre (${moreCount})` : 'Flere filtre',
      active: moreCount > 0,
    },
  ]
}

// Step 1 Utforsk: filters, the apartment list and the chosen favourites in one place.
// The list updates live while you filter. Apartment and sun pages are side trips from here.
export function ApartmentListScreen() {
  const { filters, setFilters, sortOption } = useSearch()
  const { favoriteIds } = useFavorites()
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null)
  const [sortOpen, setSortOpen] = useState(false)
  const shown = sortApartments(filterApartments(apartments, filters), sortOption)
  const activeFilters = countActiveFilters(filters)

  return (
    <section>
      <h1 className={styles.title}>Finn din bolig</h1>

      <FilterBar items={filterBarItems(filters)} onOpen={setOpenFilter} />

      <div className={styles.summary}>
        <p className={styles.count} aria-live="polite">
          Viser {shown.length} av {apartments.length} · eksempeldata
          {activeFilters > 0 && (
            <>
              {' · '}
              <button type="button" className={styles.link} onClick={() => setFilters(emptyFilters)}>
                Nullstill
              </button>
            </>
          )}
        </p>
        <button type="button" className={styles.sort} onClick={() => setSortOpen(true)}>
          {sortOptionLabels[sortOption]} ▾
        </button>
      </div>

      {/* The only part of the app that scrolls: filters on top and the button at the bottom stay put. */}
      <div className={styles.scroll}>
        {shown.length === 0 ? (
          <p className={styles.empty}>Ingen boliger passer filteret. Prøv å nullstille noen av valgene.</p>
        ) : (
          <div className={styles.list}>
            {shown.map((apartment) => (
              <ApartmentCard key={apartment.id} apartment={apartment} />
            ))}
          </div>
        )}
      </div>

<FavoritesBar
        favoriteIds={favoriteIds}
        compareCandidates={shown}
        max={MAX_FAVORITES}
        min={MIN_TO_RANK}
        nextLabel="Ranger"
        nextTo="/ranger"
      />

      <FilterSheet
        openKey={openFilter}
        filters={filters}
        onChange={setFilters}
        countWith={(change) => countWith(apartments, filters, change)}
        shownCount={shown.length}
        onClose={() => setOpenFilter(null)}
      />
      <SortSheet open={sortOpen} onClose={() => setSortOpen(false)} />
    </section>
  )
}
