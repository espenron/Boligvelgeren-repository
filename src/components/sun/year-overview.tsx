import type { Month } from '../../types/sun'
import styles from './year-overview.module.css'

interface YearOverviewBar {
  month: Month
  shortLabel: string // e.g. "jan"
  longLabel: string // e.g. "januar"
  hours: number
  valueLabel: string // e.g. "5 t 45 min"
}

interface YearOverviewProps {
  title: string
  bars: YearOverviewBar[]
  maxHours: number // same scale for every room in the apartment
  selectedMonth: Month
  onSelect: (month: Month) => void
}

// Hours of possible direct sun per month, one bar per month. Each bar is the button that picks the month.
export function YearOverview({ title, bars, maxHours, selectedMonth, onSelect }: YearOverviewProps) {
  const selected = bars.find((bar) => bar.month === selectedMonth)

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <strong>{title}</strong>
        {selected && (
          <span className={styles.value}>
            {selected.longLabel}: {selected.valueLabel}
          </span>
        )}
      </div>
      <div className={styles.bars} role="radiogroup" aria-label="Velg måned">
        {bars.map((bar) => {
          const isSelected = bar.month === selectedMonth
          const height = maxHours > 0 ? (bar.hours / maxHours) * 100 : 0
          return (
            <button
              key={bar.month}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${bar.longLabel}: ${bar.valueLabel}`}
              className={isSelected ? `${styles.month} ${styles.selected}` : styles.month}
              onClick={() => onSelect(bar.month)}
            >
              <span className={styles.track}>
                <span
                  className={bar.hours > 0 ? styles.bar : styles.empty}
                  style={{ height: `${height}%` }}
                />
              </span>
              <span className={styles.label}>{bar.shortLabel}</span>
            </button>
          )
        })}
      </div>
      <p className={styles.hint}>Trykk på en måned. Eksempeldag den 21. i hver måned.</p>
    </div>
  )
}
