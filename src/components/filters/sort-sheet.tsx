import { sortOptionLabels, type SortOption } from '../../lib/sort'
import { useSearch } from '../../state/use-search'
import { BottomSheet } from '../ui/bottom-sheet'
import styles from './sort-sheet.module.css'

interface SortSheetProps {
  open: boolean
  onClose: () => void
}

// Figma: "Sorter boliger · bunnpanel".
export function SortSheet({ open, onClose }: SortSheetProps) {
  const { sortOption, setSortOption } = useSearch()

  return (
    <BottomSheet title="Sorter boliger" open={open} onClose={onClose}>
      <div className={styles.options}>
        {(Object.keys(sortOptionLabels) as SortOption[]).map((option) => (
          <button
            key={option}
            type="button"
            className={option === sortOption ? `${styles.option} ${styles.active}` : styles.option}
            aria-pressed={option === sortOption}
            onClick={() => {
              setSortOption(option)
              onClose()
            }}
          >
            {sortOptionLabels[option]}
            {option === sortOption ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <p className={styles.note}>Ved lik soltid sorteres boligene etter pris.</p>
    </BottomSheet>
  )
}
