import { useNavigate } from 'react-router'
import { ChipGroup } from '../components/ui/chip-group'
import { PrimaryButton } from '../components/ui/primary-button'
import { apartments, floors } from '../data/apartments'
import { filterApartments } from '../lib/filter'
import { useSearch } from '../state/use-search'
import { emptyFilters } from '../types/filters'
import styles from './filter-screen.module.css'

// Step 3 (Figma frame 04): filters. The button shows the number of matches live.
export function FilterScreen() {
  const { filters, setFilters } = useSearch()
  const navigate = useNavigate()
  const matches = filterApartments(apartments, filters).length

  return (
    <section className={styles.screen}>
      <div className={styles.header}>
        <h1>Filtrere</h1>
        <button type="button" className={styles.reset} onClick={() => setFilters(emptyFilters)}>
          Nullstill
        </button>
      </div>
      <p className={styles.lead}>Finn boligen som passer deg.</p>

      <h2>Soverom</h2>
      <ChipGroup
        strong
        label="Soverom"
        value={filters.bedrooms}
        onChange={(bedrooms) => setFilters({ ...filters, bedrooms })}
        options={[
          { value: null, label: 'Alle' },
          { value: 1, label: '1' },
          { value: 2, label: '2' },
          { value: 3, label: '3+' },
        ]}
      />

      <h2>Bad</h2>
      <ChipGroup
        strong
        label="Bad"
        value={filters.bathrooms}
        onChange={(bathrooms) => setFilters({ ...filters, bathrooms })}
        options={[
          { value: null, label: 'Alle' },
          { value: 1, label: '1' },
          { value: 2, label: '2+' },
        ]}
      />

      <h2>Areal</h2>
      <label className={styles.slider}>
        <span>Minst {filters.minAreaM2} m²</span>
        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={filters.minAreaM2}
          onChange={(event) => setFilters({ ...filters, minAreaM2: Number(event.target.value) })}
        />
        <span className={styles.scale}>
          <span>0 m²</span>
          <span>100+ m²</span>
        </span>
      </label>

      <h2>Etasje</h2>
      <ChipGroup
        strong
        label="Etasje"
        value={filters.floor}
        onChange={(floor) => setFilters({ ...filters, floor })}
        options={[
          { value: null, label: 'Alle' },
          ...floors.map((floor) => ({ value: floor, label: `${floor}.` })),
        ]}
      />

      <h2>Minimum soltimer</h2>
      <label className={styles.slider}>
        <span>Minst {filters.minSunHours} t direkte sol i juni</span>
        <input
          type="range"
          min={0}
          max={12}
          value={filters.minSunHours}
          onChange={(event) => setFilters({ ...filters, minSunHours: Number(event.target.value) })}
        />
      </label>

      <p className={styles.note}>
        Soltimer og antall bad er eksempeldata. Prisene er fiktive eksempelpriser.
      </p>
      <PrimaryButton onClick={() => navigate('/boliger')} disabled={matches === 0}>
        Vis {matches} boliger
      </PrimaryButton>
    </section>
  )
}
