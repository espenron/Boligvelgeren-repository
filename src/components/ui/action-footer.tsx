import type { ReactNode } from 'react'
import styles from './action-footer.module.css'

interface ActionFooterProps {
  children: ReactNode // usually the "Neste: …" button, sometimes with a short line of help
}

// Fixed at the bottom of every step, so the way forward is always visible.
export function ActionFooter({ children }: ActionFooterProps) {
  return <div className={styles.footer}>{children}</div>
}
