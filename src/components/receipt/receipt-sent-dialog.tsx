import { useEffect, useRef } from 'react'
import { PrimaryButton } from '../ui/primary-button'
import styles from './receipt-sent-dialog.module.css'

interface ReceiptSentDialogProps {
  open: boolean
  onClose: () => void
}

// Pop-up that tells the buyer the receipt is sent. Simulated: no email is sent.
export function ReceiptSentDialog({ open, onClose }: ReceiptSentDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) dialogRef.current?.focus()
  }, [open])

  if (!open) return null
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-sent-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose()
        }}
      >
        <span className={styles.badge} aria-hidden="true">
          <svg className={styles.check} viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 id="receipt-sent-title" className={styles.title}>
          Kvitteringen er sendt
        </h2>
        <p>Vi har sendt en kvittering til e-posten din. Der ser du boligene i den rekkefølgen du valgte.</p>
        <p className={styles.small}>Dette er en prototype. Ingen e-post er sendt.</p>
        <PrimaryButton onClick={onClose}>Se kvitteringen</PrimaryButton>
      </div>
    </div>
  )
}
