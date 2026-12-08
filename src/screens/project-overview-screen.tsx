import projectPhoto from '../assets/images/project.jpg'
import { DeadlineNotice } from '../components/ui/deadline-notice'
import { PrimaryButton } from '../components/ui/primary-button'
import { apartments } from '../data/apartments'
import { submissionDeadline } from '../data/submission-deadline'
import { formatMillions } from '../lib/format'
import styles from './project-overview-screen.module.css'

// Step 1 (Figma frame 01): the project page for Solhagen.
export function ProjectOverviewScreen() {
  const lowestPrice = Math.min(...apartments.map((apartment) => apartment.priceNok))
  const areas = apartments.map((apartment) => apartment.areaM2)

  return (
    <section className={styles.screen}>
      <div className={styles.photo}>
        <img src={projectPhoto} alt="Illustrasjon av Solhagen" />
        <span className={styles.status}>Salget er i gang</span>
      </div>
      <p className={styles.kicker}>ET NYTT STED Å HØRE TIL</p>
      <h1>Solhagen</h1>
      <p className={styles.lead}>Lyst, grønt og litt nærmere det som betyr noe. Finn ditt hjem i Solhagen.</p>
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
      <PrimaryButton to="/bygget">Utforsk boliger</PrimaryButton>
    </section>
  )
}
