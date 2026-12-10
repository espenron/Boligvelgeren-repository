import { useState } from 'react'
import { Link } from 'react-router'
import { AllocationSheet } from '../components/allocation/allocation-sheet'
import { AllocationSummary } from '../components/allocation/allocation-summary'
import { ComparisonTable } from '../components/comparison/comparison-table'
import { RankingList } from '../components/ranking/ranking-list'
import { ActionFooter } from '../components/ui/action-footer'
import { InfoPanel } from '../components/ui/info-panel'
import { PrimaryButton } from '../components/ui/primary-button'
import { getApartmentById } from '../data/apartments'
import { MAX_FAVORITES, MIN_TO_RANK } from '../state/favorites-context'
import { useFavorites } from '../state/use-favorites'
import type { Apartment } from '../types/apartment'
import styles from './ranking-screen.module.css'

// Step 2 Ranger (Figma frame 08): compare all favourites and drag them into order.
// Key figures sit in each row (best value in green), so you see the differences while you rank.
export function RankingScreen() {
  const { rankedIds, moveRankedTo, toggleFavorite } = useFavorites()
  const [sheetOpen, setSheetOpen] = useState(false)
  const ranked = rankedIds.map(getApartmentById).filter((a): a is Apartment => a !== undefined)

  if (ranked.length < MIN_TO_RANK) {
    return (
      <section className={styles.screen}>
        <h1>Ranger boligene</h1>
        <p className={styles.muted}>
          Du trenger minst {MIN_TO_RANK} favoritter for å sammenligne. Gå tilbake til{' '}
          <Link to="/boliger">Utforsk</Link> og trykk ♥ på boligene du liker.
        </p>
        <ActionFooter>
          <PrimaryButton disabled>Neste: Send →</PrimaryButton>
        </ActionFooter>
      </section>
    )
  }

  return (
    <section className={styles.screen}>
      <h1>Ranger boligene</h1>
      <AllocationSummary apartmentId={ranked[0].id}>
        <button type="button" className={styles.queue} onClick={() => setSheetOpen(true)}>
          Se det som en kø
        </button>
      </AllocationSummary>
      <p className={styles.small}>
        Dra i ⠿ for å endre rekkefølgen. Nr. 1 er den du helst vil ha. Grønt = best.
      </p>
      <RankingList apartments={ranked} onMoveTo={moveRankedTo} onRemove={toggleFavorite} />
      {ranked.length < MAX_FAVORITES && (
        <Link to="/boliger" className={styles.addLink}>
          + Legg til en bolig til ({ranked.length} av {MAX_FAVORITES})
        </Link>
      )}
      <ActionFooter>
        <InfoPanel label="Se alle nøkkeltall" expands="overlay" opens="up">
          <ComparisonTable apartments={ranked} />
          <p className={styles.small}>
            Soltimer gjelder stua. Sol, pris, bad og energimerke er eksempeldata.
          </p>
        </InfoPanel>
        <PrimaryButton to="/send">Neste: Send →</PrimaryButton>
      </ActionFooter>
      <AllocationSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </section>
  )
}
