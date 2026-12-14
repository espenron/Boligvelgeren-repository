import { useState, type ReactNode } from 'react'
import styles from './info-panel.module.css'

interface InfoPanelProps {
  label: string // e.g. "Slik velger du bolig"
  children: ReactNode
  variant?: 'row' | 'link' // a full-width row, or a small link inside a box
  // inline: the box grows and the page may scroll (default). overlay: a panel on top, e.g. a big table.
  expands?: 'inline' | 'overlay'
  opens?: 'down' | 'up' // overlay only: up when the button sits low on the screen
}

// A button with an arrow that shows more information. Screens fit without scrolling until you open one.
export function InfoPanel({
  label,
  children,
  variant = 'row',
  expands = 'inline',
  opens = 'down',
}: InfoPanelProps) {
  const [open, setOpen] = useState(false)
  const pointsUp = expands === 'overlay' && opens === 'up' ? !open : open
  const overlayClass = `${styles.overlay} ${opens === 'down' ? styles.down : styles.up}`

  return (
    <div className={variant === 'row' ? styles.box : undefined}>
      <button
        type="button"
        className={variant === 'row' ? styles.row : styles.link}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{label}</span>
        <svg
          className={`${styles.chevron} ${pointsUp ? styles.pointsUp : ''}`}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className={expands === 'overlay' ? overlayClass : styles.inline}>
          {children}
          {expands === 'overlay' && (
            <button type="button" className={styles.close} onClick={() => setOpen(false)}>
              Lukk
            </button>
          )}
        </div>
      )}
    </div>
  )
}
