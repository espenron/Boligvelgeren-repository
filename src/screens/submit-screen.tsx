import { Link, useNavigate } from 'react-router'
import { RankedApartmentList } from '../components/apartments/ranked-apartment-list'
import { DeadlineNotice } from '../components/ui/deadline-notice'
import { PrimaryButton } from '../components/ui/primary-button'
import { StepIndicator } from '../components/ui/step-indicator'
import { getApartmentById } from '../data/apartments'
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

      <h2>Slik fordeles boligene</h2>
      <p className={styles.muted}>
        Du sender inn opptil tre boligønsker i prioritert rekkefølge. Vi tar kontakt når fordelingen er klar.
      </p>
      <div className={styles.rules}>
        <ol>
          <li>Lengst medlemstid står først i køen.</li>
          <li>Du får høyeste ledige valg på listen.</li>
          <li>Vi tar kontakt når fordelingen er klar.</li>
        </ol>
        <p className={styles.muted}>
          Innsendingstidspunkt og egenkapital påvirker ikke køen. Innsending reserverer ikke en bolig.
        </p>
      </div>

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
