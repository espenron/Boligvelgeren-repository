import { useLocation, useNavigate } from 'react-router'
import { getBackFallback } from '../../lib/steps'
import styles from './top-bar.module.css'

// Colours are inspired by EIER, but no EIER logo: this is a student prototype.
export function TopBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isFrontPage = pathname === '/'

  function goBack() {
    // HashRouter starts its history index at zero when a user opens a shared link.
    if (window.history.state?.idx > 0) {
      navigate(-1)
    } else {
      navigate(getBackFallback(pathname), { replace: true })
    }
  }

  if (isFrontPage) {
    return (
      <header className={`${styles.bar} ${styles.front}`}>
        <span className={styles.appName}>Boligvelgeren</span>
        <span className={styles.context}>
          <span className={styles.appName}>Solhagen</span>
          <span className={styles.project}>Prototype</span>
        </span>
      </header>
    )
  }

  return (
    <header className={styles.bar}>
      <button type="button" className={styles.back} onClick={goBack} aria-label="Tilbake">
        ←
      </button>
      <span className={styles.title}>Solhagen</span>
      <span aria-hidden="true" />
    </header>
  )
}
