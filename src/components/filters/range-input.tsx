import type { NumberRange } from '../../types/filters'
import styles from './range-input.module.css'

interface RangeInputProps {
  label: string // e.g. "Pris", used for screen readers and the field names
  unit: string // shown after each field, e.g. "kr" or "m²"
  value: NumberRange
  onChange: (value: NumberRange) => void
  lowest: number // the lowest and highest value among the apartments, shown as examples in the fields
  highest: number
}

function toText(value: number | null): string {
  return value === null ? '' : value.toLocaleString('nb-NO')
}

function toNumber(text: string): number | null {
  const digits = text.replace(/\D/g, '')
  return digits === '' ? null : Number(digits)
}

// Typed from–to filter, like on Finn. Easier on a phone than a slider, and exact.
export function RangeInput({ label, unit, value, onChange, lowest, highest }: RangeInputProps) {
  const reversed = value.min !== null && value.max !== null && value.min > value.max

  return (
    <fieldset className={styles.range}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.name}>Fra</span>
          <span className={styles.box}>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              aria-label={`${label} fra`}
              placeholder={lowest.toLocaleString('nb-NO')}
              value={toText(value.min)}
              onChange={(event) => onChange({ ...value, min: toNumber(event.target.value) })}
            />
            <span className={styles.unit}>{unit}</span>
          </span>
        </label>
        <span className={styles.dash} aria-hidden="true">
          –
        </span>
        <label className={styles.field}>
          <span className={styles.name}>Til</span>
          <span className={styles.box}>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              aria-label={`${label} til`}
              placeholder={highest.toLocaleString('nb-NO')}
              value={toText(value.max)}
              onChange={(event) => onChange({ ...value, max: toNumber(event.target.value) })}
            />
            <span className={styles.unit}>{unit}</span>
          </span>
        </label>
      </div>
      {reversed && (
        <p className={styles.warning} role="alert">
          «Fra» er høyere enn «Til». Bytt om tallene.
        </p>
      )}
    </fieldset>
  )
}
