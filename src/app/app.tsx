import { HashRouter, Route, Routes } from 'react-router'
import { BottomNav } from '../components/layout/bottom-nav'
import { TopBar } from '../components/layout/top-bar'
import { PrototypeBadge } from '../components/ui/prototype-badge'
import { StepIndicator } from '../components/ui/step-indicator'
import { FavoritesProvider } from '../state/favorites-provider'
import { SearchProvider } from '../state/search-provider'
import { routes } from './routes'
import styles from './app.module.css'

// The app shell: a phone-sized frame with top bar, the current screen and bottom navigation.
// New screens are added in routes.tsx, not here.
export function App() {
  return (
    <HashRouter>
      <FavoritesProvider>
        <SearchProvider>
          <div className={styles.phone}>
            <TopBar />
            <main className={styles.content}>
              <PrototypeBadge />
              <StepIndicator />
              <Routes>
                {routes.map((route) => (
                  <Route key={route.path} path={route.path} element={route.element} />
                ))}
              </Routes>
            </main>
            <BottomNav />
          </div>
        </SearchProvider>
      </FavoritesProvider>
    </HashRouter>
  )
}
