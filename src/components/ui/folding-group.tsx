import type { ReactNode } from 'react'
import styles from './folding-group.module.css'

interface FoldingGroupProps {
  title: string
  summary: string // what is chosen, shown when the group is folded
  children: ReactNode
}

// A group that folds open and shut (native <details>). The header shows the choice, so you see it without opening.
export function FoldingGroup({ title, summary, children }: FoldingGroupProps) {
  return (
    <details className={styles.group}>
      <summary className={styles.summary}>
        <span>{title}</span>
        <span className={styles.value}>{summary}</span>
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
