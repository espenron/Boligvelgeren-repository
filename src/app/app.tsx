import { HashRouter, Route, Routes } from 'react-router'
import { PrototypeBadge } from '../components/ui/prototype-badge'
import { routes } from './routes'
import styles from './app.module.css'

// The app shell: the prototype badge, the header and the screen for the current URL.
// New screens are added in routes.tsx, not here.
export function App() {
  return (
    <HashRouter>
      <main className={styles.shell}>
        <header className={styles.header}>
          <PrototypeBadge />
          <h1 className={styles.title}>Boligvelgeren · Solhagen</h1>
          <p className={styles.disclaimer}>Studentprosjekt i PRO203. Ingenting du gjør her blir sendt.</p>
        </header>
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </main>
    </HashRouter>
  )
}
