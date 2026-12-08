import { Link, useNavigate } from 'react-router'
import { AllocationSummary } from '../components/allocation/allocation-summary'
import { RankedApartmentList } from '../components/apartments/ranked-apartment-list'
import { DeadlineNotice } from '../components/ui/deadline-notice'
import { PrimaryButton } from '../components/ui/primary-button'
import { StepIndicator } from '../components/ui/step-indicator'
import { apartments, getApartmentById } from '../data/apartments'
import { submissionDeadline } from '../data/submission-deadline'
import { submitSteps } from '../lib/steps'
import { useFavorites } from '../state/use-favorites'
import type { Apartment } from '../types/apartment'
import styles from './submit-screen.module.css'

// Step 8 (Figma frame 09): check the ranking and send. Nothing is actually sent.
export function SubmitScreen() {
  const { rankedIds, submit } = useFavorites()
  const navigate = useNavigate()
  const ranked = rankedIds.map(getApartmentById).filter((a): a is Apartment => a !== undefined)

  return (
    <section className={styles.screen}>
      <h1>Send valget</h1>
      <StepIndicator steps={submitSteps} current={1} />
      <DeadlineNotice deadline={submissionDeadline} showDemoNote />

      <AllocationSummary apartmentId={ranked[0]?.id ?? apartments[0].id} />

      <div className={styles.header}>
        <h2>Din prioritering</h2>
        <Link to="/sammenlign">Endre</Link>
      </div>
      {ranked.length === 0 ? (
        <p className={styles.muted}>
          Du har ikke valgt noen boliger ennå. Gå til <Link to="/favoritter">Favoritter</Link>.
        </p>
      ) : (
        <RankedApartmentList apartments={ranked} />
      )}

      <p className={styles.muted}>
        Å sende reserverer ikke en bolig. Vi tar kontakt når fordelingen er klar.
      </p>
      <PrimaryButton
        disabled={ranked.length === 0}
        onClick={() => {
          submit()
          navigate('/kvittering')
        }}
      >
        Send valget
      </PrimaryButton>
    </section>
  )
}
