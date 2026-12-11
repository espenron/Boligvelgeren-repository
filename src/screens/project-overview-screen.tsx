import projectPhoto from '../assets/images/project.jpg'
import eierPig from '../assets/brand/eier-pig.svg'
import { AllocationSummary } from '../components/allocation/allocation-summary'
import { ActionFooter } from '../components/ui/action-footer'
import { DeadlineNotice } from '../components/ui/deadline-notice'
import { InfoPanel } from '../components/ui/info-panel'
import { PrimaryButton } from '../components/ui/primary-button'
import { apartments } from '../data/apartments'
import { submissionDeadline } from '../data/submission-deadline'
import { formatMillions } from '../lib/format'
import { flowSteps } from '../lib/steps'
import { MAX_FAVORITES, MIN_TO_RANK } from '../state/favorites-context'
import styles from './project-overview-screen.module.css'

// What you do in each numbered step. Opens on top of Start so the whole flow is clear before you begin.
const stepHelp: Record<string, string> = {
  Utforsk: `Filtrer og trykk ♥ på ${MIN_TO_RANK}–${MAX_FAVORITES} boliger du liker`,
  Ranger: 'Sammenlign dem og dra dem i den rekkefølgen du vil ha',
  Send: 'Send valget før fristen',
  Kvittering: 'Få bekreftelse på det du sendte',
}

// Start (Figma frame 01): the project, the deadline, how the steps work and how allocation works.
// Fits one screen: the photo shrinks to make room, and the details open on request.
export function ProjectOverviewScreen() {
  const lowestPrice = Math.min(...apartments.map((apartment) => apartment.priceNok))
  const areas = apartments.map((apartment) => apartment.areaM2)

  return (
    <section className={styles.screen}>
      <div className={styles.photo}>
        <img src={projectPhoto} alt="Illustrasjon av Solhagen" />
        <span className={styles.status}>Salget er i gang</span>
      </div>
      <div className={styles.intro}>
        <h1>Solhagen</h1>
        <img className={styles.mascot} src={eierPig} alt="" width="32" height="32" />
      </div>
      <dl className={styles.facts}>
        <div>
          <dt>{apartments.length} boliger</dt>
          <dd>
            {Math.min(...apartments.map((a) => a.rooms))}–{Math.max(...apartments.map((a) => a.rooms))} rom ·{' '}
            {Math.min(...areas)}–{Math.max(...areas)} m²
          </dd>
        </div>
        <div>
          <dt>Fra {formatMillions(lowestPrice)}</dt>
          <dd>Innflytting høst 2027</dd>
        </div>
      </dl>
      <DeadlineNotice deadline={submissionDeadline} />
      <InfoPanel label="Slik velger du bolig">
        <ol className={styles.howTo}>
          {flowSteps
            .filter((step) => step.numbered)
            .map((step) => (
              <li key={step.path}>
                <strong>{step.label}:</strong> {stepHelp[step.label]}
              </li>
            ))}
        </ol>
      </InfoPanel>
      <AllocationSummary apartmentId={apartments[0].id} />
      <ActionFooter>
        <PrimaryButton to="/boliger">Neste: Utforsk boliger →</PrimaryButton>
      </ActionFooter>
    </section>
  )
}
