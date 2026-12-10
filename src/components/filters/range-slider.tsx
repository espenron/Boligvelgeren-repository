import type { NumberRange } from '../../types/filters'
import styles from './range-slider.module.css'

interface RangeSliderProps {
  label: string // e.g. "Pris", for screen readers
  values: number[] // one per apartment in the project: sets the ends of the line
  dots: number[] // apartments the other filters let through, one dot each
  step: number
  value: NumberRange
  onChange: (value: NumberRange) => void
  formatValue: (value: number) => string // read aloud by screen readers, e.g. "4 500 000 kr"
}

// Two handles on one line, with a dot per apartment. Dots inside the range are purple,
// so you see what is left while you drag. A handle at the end means "no limit".
export function RangeSlider({ label, values, dots, step, value, onChange, formatValue }: RangeSliderProps) {
  const lowest = Math.min(...values)
  const highest = Math.max(...values)
  // Typed numbers can be outside the project, or reversed. Keep the drawing inside the line.
  const clamp = (number: number) => Math.min(Math.max(number, lowest), highest)
  const from = clamp(value.min ?? lowest)
  const to = clamp(value.max ?? highest)
  const percent = (number: number) => ((number - lowest) / (highest - lowest)) * 100
  // When both handles meet at the top, the "from" handle must lie on top so it can be dragged back.
  const fromOnTop = from > lowest + (highest - lowest) / 2

  return (
    <div className={styles.slider}>
      <div className={styles.dots} aria-hidden="true">
        {dots.map((number, index) => (
          <span
            key={index}
            className={number >= from && number <= to ? `${styles.dot} ${styles.inside}` : styles.dot}
            style={{ left: `${percent(number)}%` }}
          />
        ))}
      </div>
      <div className={styles.track}>
        <span
          className={styles.selected}
          style={{
            left: `${percent(Math.min(from, to))}%`,
            right: `${100 - percent(Math.max(from, to))}%`,
          }}
        />
        <input
          type="range"
          className={fromOnTop ? `${styles.handle} ${styles.top}` : styles.handle}
          min={lowest}
          max={highest}
          step={step}
          value={from}
          aria-label={`${label} fra`}
          aria-valuetext={formatValue(from)}
          onChange={(event) => {
            const next = Math.min(Number(event.target.value), to)
            onChange({ ...value, min: next <= lowest ? null : next })
          }}
        />
        <input
          type="range"
          className={styles.handle}
          min={lowest}
          max={highest}
          step={step}
          value={to}
          aria-label={`${label} til`}
          aria-valuetext={formatValue(to)}
          onChange={(event) => {
            const next = Math.max(Number(event.target.value), from)
            onChange({ ...value, max: next >= highest ? null : next })
          }}
        />
      </div>
    </div>
  )
}
