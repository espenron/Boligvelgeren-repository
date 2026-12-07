import type { ReactNode } from 'react'
import styles from './chip-group.module.css'

interface ChipOption<T> {
  value: T
  label: ReactNode
}

interface ChipGroupProps<T> {
  options: ChipOption<T>[]
  value: T
  onChange: (value: T) => void
  label: string // for screen readers
  strong?: boolean // filled purple with a check mark (filter screen)
}

// A row of equal-width choice buttons (Vår/Sommer, Stue/Kjøkken, 09.00/12.00 …). The chosen one is light purple.
export function ChipGroup<T extends string | number | null>({
  options,
  value,
  onChange,
  label,
  strong = false,
}: ChipGroupProps<T>) {
  const activeClass = strong ? styles.strong : styles.active

  return (
    <div className={styles.group} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={String(option.value)}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          className={option.value === value ? `${styles.chip} ${activeClass}` : styles.chip}
          onClick={() => onChange(option.value)}
        >
          {strong && option.value === value && options.length <= 4 ? '✓ ' : ''}
          {option.label}
        </button>
      ))}
    </div>
  )
}
