import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './primary-button.module.css'

interface PrimaryButtonProps {
  children: ReactNode
  to?: string // renders a link when set
  onClick?: () => void
  disabled?: boolean
}

// Full-width purple main button from the Figma sketch.
export function PrimaryButton({ children, to, onClick, disabled }: PrimaryButtonProps) {
  if (to && !disabled) {
    return (
      <Link to={to} className={styles.button}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={styles.button} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
