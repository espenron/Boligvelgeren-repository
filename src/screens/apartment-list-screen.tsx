import { useState } from 'react'
import { ApartmentCard } from '../components/apartments/apartment-card'
import { FavoritesBar } from '../components/favorites/favorites-bar'
import { FilterBar, type FilterBarItem } from '../components/filters/filter-bar'
import { FilterSheet, type FilterKey, type FilterValues } from '../components/filters/filter-sheet'
import { SortSheet } from '../components/filters/sort-sheet'
import { apartments } from '../data/apartments'
import { countActiveFilters, countWith, filterApartments, isRangeSet } from '../lib/filter'
import { formatMillions, formatRange } from '../lib/format'
import { sortApartments, sortOptionLabels } from '../lib/sort'
import { MAX_FAVORITES, MIN_TO_RANK } from '../state/favorites-context'
import { useFavorites } from '../state/use-favorites'
import { useSearch } from '../state/use-search'
import { emptyFilters, type Filters } from '../types/filters'
import styles from './apartment-list-screen.module.css'

// Price and area of every apartment, and of those the other filters let through (dots on the sliders).
function sliderValues(filters: Filters): FilterValues {
  const withoutPrice = filterApartments(apartments, { ...filters, priceNok: emptyFilters.priceNok })
  const withoutArea = filterApartments(apartments, { ...filters, areaM2: emptyFilters.areaM2 })
  return {
    priceNok: { all: apartments.map((a) => a.priceNok), dots: withoutPrice.map((a) => a.priceNok) },
    areaM2: { all: apartments.map((a) => a.areaM2), dots: withoutArea.map((a) => a.areaM2) },
  }
}

function filterBarItems(filters: Filters): FilterBarItem<FilterKey>[] {
  const moreCount =
    countActiveFilters(filters) -
    [isRangeSet(filters.priceNok), filters.minBedrooms > 0, filters.minSunHours > 0].filter(Boolean).length
  return [
    {
      key: 'price',
      label: isRangeSet(filters.priceNok)
        ? formatRange(filters.priceNok.min, filters.priceNok.max, formatMillions)
        : 'Pris',
      active: isRangeSet(filters.priceNok),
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
        values={sliderValues(filters)}
        onClose={() => setOpenFilter(null)}
      />
      <SortSheet open={sortOpen} onClose={() => setSortOpen(false)} />
    </section>
  )
}
