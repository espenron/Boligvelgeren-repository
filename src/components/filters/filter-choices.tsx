import styles from './filter-choices.module.css'

export interface FilterChoice<T> {
  value: T
  label: string
  count: number // apartments left if this choice is picked
}

interface FilterChoicesProps<T> {
  label: string // for screen readers
  choices: FilterChoice<T>[]
  isSelected: (value: T) => boolean
  onPick: (value: T) => void
  multiple?: boolean // several choices at once (price, floor …) or just one (2+ bedrooms …)
}

// Buttons for one filter, each with its count. A choice that gives no apartments is grey.
export function FilterChoices<T extends string | number>({
  label,
  choices,
  isSelected,
  onPick,
  multiple = false,
}: FilterChoicesProps<T>) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      {choices.map((choice) => {
        const selected = isSelected(choice.value)
        const empty = choice.count === 0 && !selected
        return (
          <button
            key={choice.value}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={selected}
            disabled={empty}
            className={selected ? `${styles.choice} ${styles.selected}` : styles.choice}
            onClick={() => onPick(choice.value)}
          >
            {selected ? '✓ ' : ''}
            {choice.label}
            <span className={styles.count}>({choice.count})</span>
          </button>
        )
      })}
    </div>
  )
}
