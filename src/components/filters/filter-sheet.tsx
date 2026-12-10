import { bedroomOptions, sunHourOptions } from '../../data/filter-options'
import { emptyFilters, type Filters } from '../../types/filters'
import { formatPrice } from '../../lib/format'
import { BottomSheet } from '../ui/bottom-sheet'
import { PrimaryButton } from '../ui/primary-button'
import { FilterChoices } from './filter-choices'
import { MoreFilters } from './more-filters'
import { RangeInput } from './range-input'
import styles from './filter-sheet.module.css'

export type FilterKey = 'price' | 'bedrooms' | 'sun' | 'more'

export const filterSheetTitles: Record<FilterKey, string> = {
  price: 'Pris',
  bedrooms: 'Soverom',
  sun: 'Sol i juni',
  more: 'Flere filtre',
}

// For the price and area sliders: every value in the project (sets the ends of the line),
// and the values of the apartments the other filters let through (the dots).
export interface FilterValues {
  priceNok: { all: number[]; dots: number[] }
  areaM2: { all: number[]; dots: number[] }
}

interface FilterSheetProps {
  openKey: FilterKey | null
  filters: Filters
  onChange: (filters: Filters) => void
  countWith: (change: Partial<Filters>) => number
  shownCount: number
  values: FilterValues
  onClose: () => void
}

// The bottom sheet for one filter. The list behind it updates while you choose.
export function FilterSheet({
  openKey,
  filters,
  onChange,
  countWith,
  shownCount,
  values,
  onClose,
}: FilterSheetProps) {
  if (!openKey) return null

  return (
    <BottomSheet title={filterSheetTitles[openKey]} open onClose={onClose}>
      <div className={styles.body}>
        {openKey === 'price' && (
          <RangeInput
            label="Pris"
            unit="kr"
            value={filters.priceNok}
            onChange={(priceNok) => onChange({ ...filters, priceNok })}
            values={values.priceNok.all}
            dots={values.priceNok.dots}
            step={100_000}
            formatValue={formatPrice}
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

        {openKey === 'more' && (
          <MoreFilters
            filters={filters}
            onChange={onChange}
            countWith={countWith}
            areaValues={values.areaM2}
          />
        )}
      </div>

      <div className={styles.footer}>
        {openKey === 'more' && (
          <button
            type="button"
            className={styles.reset}
            onClick={() =>
              onChange({
                ...emptyFilters,
                priceNok: filters.priceNok,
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
