import styles from './filter-bar.module.css'

export interface FilterBarItem<K extends string> {
  key: K
  label: string // shows the choice when the filter is on, e.g. "Sol: 6+ t"
  active: boolean
}

interface FilterBarProps<K extends string> {
  items: FilterBarItem<K>[]
  onOpen: (key: K) => void
}

// One row of filter buttons above the apartment list. Each opens a bottom sheet.
export function FilterBar<K extends string>({ items, onOpen }: FilterBarProps<K>) {
  return (
    <div className={styles.bar} role="toolbar" aria-label="Filtre">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={item.active ? `${styles.item} ${styles.active}` : styles.item}
          onClick={() => onOpen(item.key)}
        >
          {item.label} <span aria-hidden="true">▾</span>
        </button>
      ))}
    </div>
  )
}
