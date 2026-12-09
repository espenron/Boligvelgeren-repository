import { areaOptions, bathroomOptions, floorOptions } from '../../data/filter-options'
import { toggleInList } from '../../lib/filter'
import { facingGroupLabels, outdoorLabels, viewTypeLabels } from '../../lib/labels'
import type { Outdoor, ViewType } from '../../types/apartment'
import type { FacingGroup, Filters } from '../../types/filters'
import { FoldingGroup } from '../ui/folding-group'
import { FilterChoices } from './filter-choices'
import styles from './more-filters.module.css'

interface MoreFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  countWith: (change: Partial<Filters>) => number
}

const views = Object.keys(viewTypeLabels) as ViewType[]
const outdoors: Exclude<Outdoor, 'none'>[] = ['balcony', 'roofTerrace']
const facings = Object.keys(facingGroupLabels) as FacingGroup[]

function listSummary(labels: string[]): string {
  return labels.length === 0 ? 'Alle' : labels.join(', ')
}

// The filters fewer people use, in folding groups (Areal, Etasje, Utsikt, Uteplass, Bad, Stue mot).
export function MoreFilters({ filters, onChange, countWith }: MoreFiltersProps) {
  return (
    <div className={styles.groups}>
      <FoldingGroup title="Areal" summary={filters.minAreaM2 > 0 ? `${filters.minAreaM2}+ m²` : 'Alle'}>
        <FilterChoices<number>
          label="Areal"
          choices={[0, ...areaOptions].map((m2) => ({
            value: m2,
            label: m2 === 0 ? 'Alle' : `${m2}+ m²`,
            count: countWith({ minAreaM2: m2 }),
          }))}
          isSelected={(m2) => filters.minAreaM2 === m2}
          onPick={(m2) => onChange({ ...filters, minAreaM2: m2 })}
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
