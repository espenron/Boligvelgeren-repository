import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './primary-button.module.css'

interface PrimaryButtonProps {
  children: ReactNode
  to?: string // renders a link when set
  onClick?: () => void
  disabled?: boolean
  compact?: boolean // lower button with smaller text, for secondary actions on a page
}

// Full-width purple main button from the Figma sketch.
export function PrimaryButton({ children, to, onClick, disabled, compact = false }: PrimaryButtonProps) {
  const className = compact ? `${styles.button} ${styles.compact}` : styles.button
  if (to && !disabled) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
