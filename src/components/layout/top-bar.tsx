import { useLocation, useNavigate } from 'react-router'
import eierHouse from '../../assets/brand/eier-house.svg'
import eierLogo from '../../assets/brand/eier-logo.svg'
import { getBackFallback } from '../../lib/steps'
import styles from './top-bar.module.css'

// Keep the student prototype label visible on every step of this local preview.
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

  return (
    <header className={styles.bar}>
      <div className={styles.brand}>
        {!isFrontPage && (
          <button type="button" className={styles.back} onClick={goBack} aria-label="Tilbake">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>
          </button>
        )}
        <picture className={styles.logo}>
          {!isFrontPage && <source media="(max-width: 379px)" srcSet={eierHouse} />}
          <img src={eierLogo} alt="EIER" />
        </picture>
      </div>
      <span className={styles.title}>{isFrontPage ? 'Boligvelgeren' : 'Solhagen'}</span>
      <span className={styles.badge}>Prototype</span>
    </header>
  )
}
