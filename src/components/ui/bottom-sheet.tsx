import type { ReactNode } from 'react'
import styles from './bottom-sheet.module.css'

interface BottomSheetProps {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

// Panel that slides up from the bottom (Figma: "Sorter boliger" and "Slik fordeles boligene").
export function BottomSheet({ title, open, onClose, children }: BottomSheetProps) {
  if (!open) return null
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Lukk">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
