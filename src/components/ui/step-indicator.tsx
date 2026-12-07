import styles from './step-indicator.module.css'

interface StepIndicatorProps {
  steps: string[]
  current: number // index of the current step
}

// "1 Prioriter · 2 Send · 3 Bekreftelse" at the top of the send and receipt screens.
export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <li key={step} className={index <= current ? `${styles.step} ${styles.done}` : styles.step}>
          <span className={styles.number}>{index + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  )
}
