import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './secondary-button.module.css'

interface SecondaryButtonProps {
  children: ReactNode
  to?: string
  onClick?: () => void
}

// Full-width grey button (e.g. "Tilbake til boligen").
export function SecondaryButton({ children, to, onClick }: SecondaryButtonProps) {
  if (to) {
    return (
      <Link to={to} className={styles.button}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {children}
    </button>
  )
}
