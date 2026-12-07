import { NavLink } from 'react-router'
import { useFavorites } from '../../state/use-favorites'
import styles from './bottom-nav.module.css'

const tabs = [
  { to: '/boliger', label: 'Utforsk', icon: '⌂' },
  { to: '/favoritter', label: 'Favoritter', icon: '♡' },
  { to: '/sammenlign', label: 'Sammenlign', icon: '▯▯' },
]

// Bottom navigation with the three tabs from the Figma sketch.
export function BottomNav() {
  const { favoriteIds } = useFavorites()

  return (
    <nav className={styles.nav}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) => (isActive ? `${styles.tab} ${styles.active}` : styles.tab)}
        >
          <span className={styles.icon} aria-hidden="true">
            {tab.icon}
          </span>
          {tab.label}
          {tab.to === '/favoritter' && favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ''}
        </NavLink>
      ))}
    </nav>
  )
}
