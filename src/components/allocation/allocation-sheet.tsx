import { BottomSheet } from '../ui/bottom-sheet'
import { SecondaryButton } from '../ui/secondary-button'
import styles from './allocation-sheet.module.css'

interface AllocationSheetProps {
  open: boolean
  onClose: () => void
}

// Figma: "Slik fordeles boligene · bunnpanel". The rule is our assumption (see PRODUCT.md).
export function AllocationSheet({ open, onClose }: AllocationSheetProps) {
  return (
    <BottomSheet title="Slik fordeles boligene" open={open} onClose={onClose}>
      <p>Tenk på fordelingen som en kø. Medlemstiden (ansienniteten) avgjør plassen.</p>
      <p className={styles.example}>Begge har A-303 som 1. valg</p>
      <p className={styles.kicker}>KØ ETTER MEDLEMSTID</p>
      <ol className={styles.queue}>
        <li className={styles.person}>
          <span className={styles.place}>1</span>
          <div>
            <strong>Kari · medlem i 5 år</strong>
            <p>1. valg: A-303</p>
            <p className={styles.winner}>Får A-303 · førstevalget sitt</p>
            <p className={styles.muted}>5 års medlemstid gir plass foran Ola.</p>
          </div>
        </li>
        <li className={styles.person}>
          <span className={styles.place}>2</span>
          <div>
            <strong>Ola · medlem i 2 år</strong>
            <p>Får neste ledige bolig på listen</p>
            <p className={styles.muted}>A-303 er tatt. Neste prioritering vurderes.</p>
          </div>
        </li>
      </ol>
      <p className={styles.info}>ⓘ Innsendingstidspunkt og egenkapital påvirker ikke køplasseringen.</p>
      <SecondaryButton onClick={onClose}>Tilbake til rangeringen</SecondaryButton>
    </BottomSheet>
  )
}
