import { useState } from 'react'
import { Navigate } from 'react-router'
import { RankedApartmentList } from '../components/apartments/ranked-apartment-list'
import { ReceiptSentDialog } from '../components/receipt/receipt-sent-dialog'
import { ActionFooter } from '../components/ui/action-footer'
import { InfoPanel } from '../components/ui/info-panel'
import { PrimaryButton } from '../components/ui/primary-button'
import { AllocationSummary } from '../components/allocation/allocation-summary'
import { apartments, getApartmentById } from '../data/apartments'
import { useFavorites } from '../state/use-favorites'
import type { Apartment } from '../types/apartment'
import styles from './receipt-screen.module.css'

// Step 4 Kvittering (Figma frame 10): receipt. Shows the choices, the time and what happens next.
export function ReceiptScreen() {
  const { rankedIds, submittedAt } = useFavorites()
  const [dialogOpen, setDialogOpen] = useState(true)
  const ranked = rankedIds.map(getApartmentById).filter((a): a is Apartment => a !== undefined)

  // Nothing sent yet (e.g. a shared link or a reload): go to Send instead of showing a false receipt.
  if (!submittedAt) return <Navigate to="/send" replace />

  return (
    <section className={styles.screen}>
      <div className={styles.title}>
        <span className={styles.check} aria-hidden="true">
          ✓
        </span>
        <h1>Valget ditt er registrert</h1>
      </div>
      <p className={styles.muted}>
        Takk! Dine boligønsker i Solhagen er nå lagt inn i prioritert rekkefølge.
      </p>
      <p className={styles.small}>
        Sendt {submittedAt.toLocaleString('nb-NO', { dateStyle: 'long', timeStyle: 'short' })}
      </p>

      {ranked.length > 0 && <RankedApartmentList apartments={ranked} />}

      <InfoPanel label="Hva skjer videre?">
        <p>Prosjektet går gjennom ønskene og tar kontakt med deg om tilgjengelighet og videre prosess.</p>
        <AllocationSummary apartmentId={ranked[0]?.id ?? apartments[0].id} />
      </InfoPanel>
      <p className={styles.small}>
        Dette er en prototype. Ingen boligønsker er faktisk sendt eller registrert.
      </p>
      <ActionFooter>
        <PrimaryButton to="/">Tilbake til prosjektet</PrimaryButton>
      </ActionFooter>
      <ReceiptSentDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </section>
  )
}
