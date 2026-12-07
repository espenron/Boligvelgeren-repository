import type { ReactElement } from 'react'
import { Link, useLocation } from 'react-router'
import { useFavorites } from '../../state/use-favorites'
import styles from './bottom-nav.module.css'

const homeIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />
  </svg>
)
const heartIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.7 4 7.1 4c2 0 3.6 1.1 4.9 2.8C13.3 5.1 14.9 4 16.9 4c3.4 0 5.7 3.4 4.4 6.8C19.5 15.4 12 20 12 20z" />
  </svg>
)
const compareIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="4" width="6.5" height="16" rx="1" />
    <rect x="13.5" y="4" width="6.5" height="16" rx="1" />
  </svg>
)

interface Tab {
  to: string
  label: string
  icon: ReactElement
  matches: (pathname: string) => boolean
}

const tabs: Tab[] = [
  {
    to: '/boliger',
    label: 'Utforsk',
    icon: homeIcon,
    matches: (p) => p === '/' || p.startsWith('/bygget') || p.startsWith('/boliger'),
  },
  { to: '/favoritter', label: 'Favoritter', icon: heartIcon, matches: (p) => p.startsWith('/favoritter') },
  {
    to: '/sammenlign',
    label: 'Sammenlign',
    icon: compareIcon,
    matches: (p) => ['/sammenlign', '/send', '/kvittering'].some((path) => p.startsWith(path)),
  },
]

// Bottom navigation with the three tabs from the Figma sketch.
export function BottomNav() {
  const { pathname } = useLocation()
  const { favoriteIds } = useFavorites()

  return (
    <nav className={styles.nav}>
      {tabs.map((tab) => {
        const active = tab.matches(pathname)
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={active ? `${styles.tab} ${styles.active}` : styles.tab}
            aria-current={active ? 'page' : undefined}
          >
            <span className={styles.icon}>{tab.icon}</span>
            {tab.label}
            {tab.to === '/favoritter' && favoriteIds.length > 0 && (
              <span className={styles.count}>{favoriteIds.length}</span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
