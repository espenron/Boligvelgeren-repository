import type { ReactNode } from 'react'
import { InfoPanel } from '../ui/info-panel'
import styles from './allocation-summary.module.css'

interface AllocationSummaryProps {
  apartmentId: string // used in the example, e.g. the buyer's 1st choice
  children?: ReactNode // e.g. a button that opens the full explanation
}

// The allocation rule in one sentence. The example with Kari and Ola folds out on request. Our assumption, see PRODUCT.md.
export function AllocationSummary({ apartmentId, children }: AllocationSummaryProps) {
  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <strong>Slik fordeles boligene</strong>
        <span className={styles.tag}>Forenklet</span>
      </div>
      <p>Den som har vært medlem i EIER lengst, får velge først, ikke den som sender først.</p>
      <InfoPanel label="Se eksempel" variant="link">
        <div className={styles.example}>
          <p>Eksempel: Kari (medlem i 5 år) og Ola (2 år) har begge {apartmentId} øverst på lista.</p>
          <p>Da får Kari {apartmentId}, og Ola får den neste ledige boligen på lista si.</p>
        </div>
      </InfoPanel>
      {children}
    </div>
  )
}
