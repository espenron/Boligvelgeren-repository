import type { NumberRange } from '../../types/filters'
import { RangeSlider } from './range-slider'
import styles from './range-input.module.css'

interface RangeInputProps {
  label: string // e.g. "Pris", used for screen readers and the field names
  unit: string // shown after each field, e.g. "kr" or "m²"
  value: NumberRange
  onChange: (value: NumberRange) => void
  values: number[] // one per apartment in the project: the ends of the slider and the examples in the fields
  dots: number[] // apartments the other filters let through, shown as dots on the slider
  step: number // how far one step on the slider moves
  formatValue: (value: number) => string
}

function toText(value: number | null): string {
  return value === null ? '' : value.toLocaleString('nb-NO')
}

function toNumber(text: string): number | null {
  const digits = text.replace(/\D/g, '')
  return digits === '' ? null : Number(digits)
}

// From–to filter: a slider with a dot per apartment for quick exploring, and fields
// like on Finn for exact numbers. Both change the same value.
export function RangeInput({
  label,
  unit,
  value,
  onChange,
  values,
  dots,
  step,
  formatValue,
}: RangeInputProps) {
  const lowest = Math.min(...values)
  const highest = Math.max(...values)
  const reversed = value.min !== null && value.max !== null && value.min > value.max

  return (
    <fieldset className={styles.range}>
      <legend className={styles.legend}>{label}</legend>
      <RangeSlider
        label={label}
        values={values}
        dots={dots}
        step={step}
        value={value}
        onChange={onChange}
        formatValue={formatValue}
      />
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
