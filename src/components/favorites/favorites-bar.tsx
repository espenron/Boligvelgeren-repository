import { apartments as allApartments } from '../../data/apartments'
import type { Apartment } from '../../types/apartment'
import { ComparisonTable } from '../comparison/comparison-table'
import { ActionFooter } from '../ui/action-footer'
import { InfoPanel } from '../ui/info-panel'
import { PrimaryButton } from '../ui/primary-button'
import styles from './favorites-bar.module.css'

interface FavoritesBarProps {
  favoriteIds: string[]
  compareCandidates?: Apartment[]
  max: number
  min: number // needed to go on
  nextLabel: string
  nextTo: string
}

// Fixed at the bottom of Utforsk: how many are chosen, comparison access, and the way on to the next step.
export function FavoritesBar({
  favoriteIds,
  compareCandidates = [],
  max,
  min,
  nextLabel,
  nextTo,
}: FavoritesBarProps) {
  const ready = favoriteIds.length >= min
  const help = !ready
    ? `Trykk ♥ på minst ${min}`
    : favoriteIds.length >= max
      ? 'Maks valgt'
      : 'Du kan velge én til'

  const favoriteApartments = favoriteIds
    .map((id) => allApartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined)

  const toCompare =
    favoriteApartments.length >= 2 ? favoriteApartments : compareCandidates.slice(0, max)
  const canCompare = toCompare.length >= 2
  const isComparingFavorites = favoriteApartments.length >= 2

  return (
    <ActionFooter>
      {canCompare && (
        <InfoPanel label="Sammenlign" expands="overlay" opens="up">
          <p className={styles.help}>
            {isComparingFavorites
              ? 'Sammenligner valgte favoritter side om side. Grønt = best.'
              : 'Sammenligner første boliger i lista før du velger favoritter. Grønt = best.'}
          </p>
          <ComparisonTable apartments={toCompare} />
          <p className={styles.help}>
            Soltimer gjelder stua. Sol, pris, bad og energimerke er eksempeldata.
          </p>
        </InfoPanel>
      )}
      <div className={styles.row}>
        <div className={styles.status} aria-live="polite">
          <span className={styles.slots} aria-hidden="true">
            {Array.from({ length: max }, (_, index) => (
              <span
                key={index}
                className={index < favoriteIds.length ? `${styles.slot} ${styles.filled}` : styles.slot}
              >
                {index < favoriteIds.length ? '♥' : ''}
              </span>
            ))}
          </span>
          <span>
            <strong>
              {favoriteIds.length} av {max} valgt
            </strong>
            <span className={styles.help}>{help}</span>
          </span>
        </div>
        <PrimaryButton to={nextTo} disabled={!ready}>
          Neste: {nextLabel} →
        </PrimaryButton>
      </div>
    </ActionFooter>
  )
}
