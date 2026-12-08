import { useState } from 'react'
import { RankedApartmentList } from '../components/apartments/ranked-apartment-list'
import { ReceiptSentDialog } from '../components/receipt/receipt-sent-dialog'
import { PrimaryButton } from '../components/ui/primary-button'
import { StepIndicator } from '../components/ui/step-indicator'
import { AllocationSummary } from '../components/allocation/allocation-summary'
import { apartments, getApartmentById } from '../data/apartments'
import { useFavorites } from '../state/use-favorites'
import type { Apartment } from '../types/apartment'
import styles from './receipt-screen.module.css'

// Step 9 (Figma frame 10): receipt. Shows the choices, the time and what happens next.
export function ReceiptScreen() {
  const { rankedIds, submittedAt } = useFavorites()
  const [dialogOpen, setDialogOpen] = useState(true)
  const ranked = rankedIds.map(getApartmentById).filter((a): a is Apartment => a !== undefined)

  return (
    <section className={styles.screen}>
      <StepIndicator steps={['Prioritert', 'Sendt', 'Bekreftet']} current={2} />
      <span className={styles.check} aria-hidden="true">
        ✓
      </span>
      <h1>Valget ditt er registrert</h1>
      <p className={styles.muted}>
        Takk! Dine boligønsker i Solhagen er nå lagt inn i prioritert rekkefølge.
      </p>
      {submittedAt && (
        <p className={styles.small}>
          Sendt {submittedAt.toLocaleString('nb-NO', { dateStyle: 'long', timeStyle: 'short' })}
        </p>
      )}

      {ranked.length > 0 && <RankedApartmentList apartments={ranked} />}

      <AllocationSummary apartmentId={ranked[0]?.id ?? apartments[0].id} />

      <div className={styles.next}>
        <strong>Hva skjer videre?</strong>
        <p className={styles.muted}>
          Prosjektet går gjennom ønskene og tar kontakt med deg om tilgjengelighet og videre prosess.
        </p>
      </div>
      <p className={styles.small}>
        Dette er en prototype. Ingen boligønsker er faktisk sendt eller registrert.
      </p>
      <PrimaryButton to="/">Tilbake til prosjektet</PrimaryButton>
      <ReceiptSentDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </section>
  )
}
