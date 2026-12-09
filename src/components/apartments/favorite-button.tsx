import { useFavorites } from '../../state/use-favorites'
import styles from './favorite-button.module.css'

interface FavoriteButtonProps {
  apartmentId: string
}

// Round heart button on top of the apartment image.
export function FavoriteButton({ apartmentId }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, canAddFavorite } = useFavorites()
  const saved = isFavorite(apartmentId)
  const blocked = !saved && !canAddFavorite // max reached: remove one first

  return (
    <button
      type="button"
      className={saved ? `${styles.heart} ${styles.saved}` : styles.heart}
      aria-pressed={saved}
      disabled={blocked}
      aria-label={
        saved
          ? `Fjern ${apartmentId} fra favoritter`
          : blocked
            ? `Du har valgt maks antall. Fjern en favoritt for å velge ${apartmentId}`
            : `Legg ${apartmentId} til i favoritter`
      }
      onClick={(event) => {
        event.preventDefault()
        toggleFavorite(apartmentId)
      }}
    >
      {saved ? '♥' : '♡'}
    </button>
  )
}
