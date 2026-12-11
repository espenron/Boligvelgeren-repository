import { Link, useLocation } from 'react-router'
import { flowSteps, getCurrentStep } from '../../lib/steps'
import { useFavorites } from '../../state/use-favorites'
import styles from './step-indicator.module.css'

// Dots at the top: which step you are on, what you have done and what comes next.
// Done steps are links back, until the choice is sent. Later steps are reached with the "Neste" button.
export function StepIndicator() {
  const { pathname } = useLocation()
  const { submittedAt } = useFavorites()
  const current = getCurrentStep(pathname)
  return (
    <nav aria-label="Steg i boligvalget">
      <ol className={styles.steps}>
        {flowSteps.map((step, index) => {
          const number = flowSteps.slice(0, index + 1).filter((item) => item.numbered).length
          const state = index < current ? 'done' : index === current ? 'current' : 'todo'
          const content = (
            <>
              <span className={styles.dot} aria-hidden="true">
                {state === 'done' ? '✓' : step.numbered ? number : ''}
              </span>
              <span className={styles.label}>{step.label}</span>
            </>
          )
          return (
            <li
              key={step.path}
              className={`${styles.step} ${styles[state] ?? ''}`}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              {state === 'done' && !submittedAt ? (
                <Link
                  to={step.path}
                  className={styles.link}
                  aria-label={`${step.label}, fullført. Gå tilbake`}
                >
                  {content}
                </Link>
              ) : (
                <span className={styles.link}>{content}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
