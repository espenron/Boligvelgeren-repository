import { ActionFooter } from '../ui/action-footer'
import { PrimaryButton } from '../ui/primary-button'
import styles from './favorites-bar.module.css'

interface FavoritesBarProps {
  favoriteIds: string[]
  max: number
  min: number // needed to go on
  nextLabel: string
  nextTo: string
}

// Fixed at the bottom of Utforsk: how many are chosen, and the way on to the next step. One row, so the list gets the room.
export function FavoritesBar({ favoriteIds, max, min, nextLabel, nextTo }: FavoritesBarProps) {
  const ready = favoriteIds.length >= min
  const help = !ready
    ? `Trykk ♥ på minst ${min}`
    : favoriteIds.length >= max
      ? 'Maks valgt'
      : 'Du kan velge én til'

  return (
    <ActionFooter>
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
