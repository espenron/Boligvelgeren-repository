import { bedroomOptions, sunHourOptions } from '../../data/filter-options'
import { toggleInList } from '../../lib/filter'
import { priceRangeLabels } from '../../lib/labels'
import { emptyFilters, type Filters, type PriceRange } from '../../types/filters'
import { BottomSheet } from '../ui/bottom-sheet'
import { PrimaryButton } from '../ui/primary-button'
import { FilterChoices } from './filter-choices'
import { MoreFilters } from './more-filters'
import styles from './filter-sheet.module.css'

export type FilterKey = 'price' | 'bedrooms' | 'sun' | 'more'

export const filterSheetTitles: Record<FilterKey, string> = {
  price: 'Pris',
  bedrooms: 'Soverom',
  sun: 'Sol i juni',
  more: 'Flere filtre',
}

interface FilterSheetProps {
  openKey: FilterKey | null
  filters: Filters
  onChange: (filters: Filters) => void
  countWith: (change: Partial<Filters>) => number
  shownCount: number
  onClose: () => void
}

// The bottom sheet for one filter. The list behind it updates while you choose.
export function FilterSheet({
  openKey,
  filters,
  onChange,
  countWith,
  shownCount,
  onClose,
}: FilterSheetProps) {
  if (!openKey) return null

  return (
    <BottomSheet title={filterSheetTitles[openKey]} open onClose={onClose}>
      <div className={styles.body}>
        {openKey === 'price' && (
          <FilterChoices<PriceRange>
            label="Pris"
            multiple
            choices={(Object.keys(priceRangeLabels) as PriceRange[]).map((range) => ({
              value: range,
              label: priceRangeLabels[range],
              count: countWith({ priceRanges: [range] }),
            }))}
            isSelected={(range) => filters.priceRanges.includes(range)}
            onPick={(range) =>
              onChange({ ...filters, priceRanges: toggleInList(filters.priceRanges, range) })
            }
          />
        )}

        {openKey === 'bedrooms' && (
          <>
            <FilterChoices<number>
              label="Soverom"
              choices={[0, ...bedroomOptions].map((n) => ({
                value: n,
                label: n === 0 ? 'Alle' : `${n}+`,
                count: countWith({ minBedrooms: n }),
              }))}
              isSelected={(n) => filters.minBedrooms === n}
              onPick={(n) => onChange({ ...filters, minBedrooms: n })}
            />
            <p className={styles.note}>2+ passer ofte for par, 3+ for familier.</p>
          </>
        )}

        {openKey === 'sun' && (
          <>
            <FilterChoices<number>
              label="Timer direkte sol"
              choices={[0, ...sunHourOptions].map((hours) => ({
                value: hours,
                label: hours === 0 ? 'Alle' : `${hours}+ t`,
                count: countWith({ minSunHours: hours }),
              }))}
              isSelected={(hours) => filters.minSunHours === hours}
              onPick={(hours) => onChange({ ...filters, minSunHours: hours })}
            />
            <p className={styles.note}>
              Timer med direkte sol i stua en dag i juni. Soltimer er eksempeldata.
            </p>
          </>
        )}

        {openKey === 'more' && <MoreFilters filters={filters} onChange={onChange} countWith={countWith} />}
      </div>

      <div className={styles.footer}>
        {openKey === 'more' && (
          <button
            type="button"
            className={styles.reset}
            onClick={() =>
              onChange({
                ...emptyFilters,
                priceRanges: filters.priceRanges,
                minBedrooms: filters.minBedrooms,
                minSunHours: filters.minSunHours,
              })
            }
          >
            Nullstill flere filtre
          </button>
        )}
        <PrimaryButton onClick={onClose}>Vis {shownCount} boliger</PrimaryButton>
      </div>
    </BottomSheet>
  )
}
