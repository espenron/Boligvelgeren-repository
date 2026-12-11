import { formatArea, formatPrice } from '../../lib/format'
import type { Apartment } from '../../types/apartment'
import styles from './comparison-table.module.css'

interface ComparisonTableProps {
  apartments: Apartment[]
}

interface Row {
  label: string
  value: (apartment: Apartment) => number
  format: (apartment: Apartment) => string
  best: 'low' | 'high'
}

const rows: Row[] = [
  {
    label: 'Pris (kr)',
    value: (a) => a.priceNok,
    format: (a) => formatPrice(a.priceNok).replace(' kr', ''),
    best: 'low',
  },
  { label: 'Areal', value: (a) => a.areaM2, format: (a) => formatArea(a.areaM2), best: 'high' },
  { label: 'Sol, juni', value: (a) => a.sunHoursJune, format: (a) => `${a.sunHoursJune} t`, best: 'high' },
  {
    label: 'Sol, des.',
    value: (a) => a.sunHoursDecember,
    format: (a) => `${a.sunHoursDecember} t`,
    best: 'high',
  },
  { label: 'Soverom', value: (a) => a.bedrooms, format: (a) => String(a.bedrooms), best: 'high' },
  { label: 'Bad', value: (a) => a.bathrooms, format: (a) => String(a.bathrooms), best: 'high' },
]

// Figma frame 08: key numbers side by side. Green = best value, also when two share it.
// No green when all are equal, since then none is better.
export function ComparisonTable({ apartments }: ComparisonTableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th />
          {apartments.map((apartment) => (
            <th key={apartment.id}>{apartment.id}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const values = apartments.map(row.value)
          const best = row.best === 'low' ? Math.min(...values) : Math.max(...values)
          const allEqual = values.every((value) => value === best)
          return (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {apartments.map((apartment) => (
                <td
                  key={apartment.id}
                  className={!allEqual && row.value(apartment) === best ? styles.best : undefined}
                >
                  {row.format(apartment)}
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
