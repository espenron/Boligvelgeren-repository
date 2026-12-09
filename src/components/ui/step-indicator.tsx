import { useLocation } from 'react-router'
import { flowSteps, getCurrentStep } from '../../lib/steps'
import styles from './step-indicator.module.css'

export function StepIndicator() {
  const { pathname } = useLocation()
  const current = getCurrentStep(pathname)
  return (
    <ol className={styles.steps} aria-label="Steg i boligvalget">
      {flowSteps.map((step, index) => (
        <li key={step.path} className={styles.step} aria-current={index === current ? 'step' : undefined}>
          <span className={styles.number} aria-hidden="true">
            {index + 1}
          </span>
          {step.label}
        </li>
      ))}
    </ol>
  )
}
