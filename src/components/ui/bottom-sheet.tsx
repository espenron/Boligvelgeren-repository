import { useEffect, useRef, type ReactNode } from 'react'
import styles from './bottom-sheet.module.css'

interface BottomSheetProps {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

// Panel that slides up from the bottom (Figma: "Sorter boliger" and "Slik fordeles boligene").
// Esc closes it, and focus moves into it so keyboard and screen reader users land in the panel.
export function BottomSheet({ title, open, onClose, children }: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Only when it opens, so typing in a field inside the panel keeps its focus.
  useEffect(() => {
    if (!open) return
    sheetRef.current?.focus()
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (!open) return null
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        ref={sheetRef}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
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
