import { bathroomOptions, floorOptions } from '../../data/filter-options'
import { toggleInList } from '../../lib/filter'
import { formatArea, formatRange } from '../../lib/format'
import { facingGroupLabels, outdoorLabels, viewTypeLabels } from '../../lib/labels'
import type { Outdoor, ViewType } from '../../types/apartment'
import type { FacingGroup, Filters } from '../../types/filters'
import { FoldingGroup } from '../ui/folding-group'
import { FilterChoices } from './filter-choices'
import { RangeInput } from './range-input'
import styles from './more-filters.module.css'

interface MoreFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  countWith: (change: Partial<Filters>) => number
  areaValues: { all: number[]; dots: number[] } // for the area slider, see FilterValues
}

const views = Object.keys(viewTypeLabels) as ViewType[]
const outdoors: Exclude<Outdoor, 'none'>[] = ['balcony', 'roofTerrace']
const facings = Object.keys(facingGroupLabels) as FacingGroup[]

function listSummary(labels: string[]): string {
  return labels.length === 0 ? 'Alle' : labels.join(', ')
}

// The filters fewer people use, in folding groups (Areal, Etasje, Utsikt, Uteplass, Bad, Stue mot).
export function MoreFilters({ filters, onChange, countWith, areaValues }: MoreFiltersProps) {
  return (
    <div className={styles.groups}>
      <FoldingGroup title="Areal" summary={formatRange(filters.areaM2.min, filters.areaM2.max, formatArea)}>
        <RangeInput
          label="Areal"
          unit="m²"
          value={filters.areaM2}
          onChange={(areaM2) => onChange({ ...filters, areaM2 })}
          values={areaValues.all}
          dots={areaValues.dots}
          step={1}
          formatValue={formatArea}
        />
      </FoldingGroup>

      <FoldingGroup title="Etasje" summary={listSummary(filters.floors.map((floor) => `${floor}.`))}>
        <FilterChoices<number>
          label="Etasje"
          multiple
          choices={floorOptions.map((floor) => ({
            value: floor,
            label: `${floor}.`,
            count: countWith({ floors: [floor] }),
          }))}
          isSelected={(floor) => filters.floors.includes(floor)}
          onPick={(floor) => onChange({ ...filters, floors: toggleInList(filters.floors, floor) })}
        />
      </FoldingGroup>

      <FoldingGroup title="Utsikt" summary={listSummary(filters.views.map((view) => viewTypeLabels[view]))}>
        <FilterChoices<ViewType>
          label="Utsikt"
          multiple
          choices={views.map((view) => ({
            value: view,
            label: viewTypeLabels[view],
            count: countWith({ views: [view] }),
          }))}
          isSelected={(view) => filters.views.includes(view)}
          onPick={(view) => onChange({ ...filters, views: toggleInList(filters.views, view) })}
        />
      </FoldingGroup>

      <FoldingGroup
        title="Uteplass"
        summary={listSummary(filters.outdoors.map((outdoor) => outdoorLabels[outdoor]))}
      >
        <FilterChoices<Exclude<Outdoor, 'none'>>
          label="Uteplass"
          multiple
          choices={outdoors.map((outdoor) => ({
            value: outdoor,
            label: outdoorLabels[outdoor],
            count: countWith({ outdoors: [outdoor] }),
          }))}
          isSelected={(outdoor) => filters.outdoors.includes(outdoor)}
          onPick={(outdoor) => onChange({ ...filters, outdoors: toggleInList(filters.outdoors, outdoor) })}
        />
      </FoldingGroup>

      <FoldingGroup title="Bad" summary={filters.minBathrooms > 0 ? `${filters.minBathrooms}+` : 'Alle'}>
        <FilterChoices<number>
          label="Bad"
          choices={[0, ...bathroomOptions].map((n) => ({
            value: n,
            label: n === 0 ? 'Alle' : `${n}+`,
            count: countWith({ minBathrooms: n }),
          }))}
          isSelected={(n) => filters.minBathrooms === n}
          onPick={(n) => onChange({ ...filters, minBathrooms: n })}
        />
      </FoldingGroup>

      <FoldingGroup
        title="Stue mot"
        summary={listSummary(filters.facings.map((facing) => facingGroupLabels[facing]))}
      >
        <FilterChoices<FacingGroup>
          label="Stue mot"
          multiple
          choices={facings.map((facing) => ({
            value: facing,
            label: facingGroupLabels[facing],
            count: countWith({ facings: [facing] }),
          }))}
          isSelected={(facing) => filters.facings.includes(facing)}
          onPick={(facing) => onChange({ ...filters, facings: toggleInList(filters.facings, facing) })}
        />
      </FoldingGroup>
    </div>
  )
}
