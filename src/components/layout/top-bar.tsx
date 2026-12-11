import { useLocation, useNavigate } from 'react-router'
import eierLogo from '../../assets/brand/eier-logo.svg'
import eierHouse from '../../assets/brand/eier-house.svg'
import { getBackFallback } from '../../lib/steps'
import styles from './top-bar.module.css'

// Original EIER wordmark on Start; the house symbol identifies the remaining screens.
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
        <span className={styles.brand}>
          <img className={styles.logo} src={eierLogo} alt="EIER" width="120" height="31" />
        </span>
        <span className={styles.context}>
          <span className={styles.appName}>Boligvelgeren</span>
          <span className={styles.project}>Solhagen</span>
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
      <span className={styles.symbol}>
        <img src={eierHouse} alt="EIER" width="42" height="31" />
      </span>
    </header>
  )
}
