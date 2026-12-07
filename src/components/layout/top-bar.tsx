import { useLocation, useNavigate } from 'react-router'
import styles from './top-bar.module.css'

// Top bar from the Figma sketch. The front page shows the app name, other screens a back arrow.
// The orange line under the bar is EIER's brand colour.
export function TopBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isFrontPage = pathname === '/'

  if (isFrontPage) {
    return (
      <header className={`${styles.bar} ${styles.front}`}>
        <span className={styles.appName}>Boligvelgeren</span>
        <span className={styles.project}>SOLHAGEN</span>
      </header>
    )
  }

  return (
    <header className={styles.bar}>
      <button type="button" className={styles.back} onClick={() => navigate(-1)} aria-label="Tilbake">
        ←
      </button>
      <span className={styles.title}>Solhagen</span>
      <span />
    </header>
  )
}
