import type { AreaInfo } from '../../data/area'
import styles from './apartment-info.module.css'

export interface ApartmentInfoProps {
  summary: string
  area: AreaInfo
}

// Short practical summary for the apartment and its surrounding area.
export function ApartmentInfo({ summary, area }: ApartmentInfoProps) {
  return (
    <div className={styles.wrapper}>
      <section className={styles.card}>
        <h2 className={styles.heading}>Om boligen</h2>
        <p className={styles.text}>{summary}</p>
      </section>

      <section className={styles.card}>
        <h2 className={styles.heading}>{area.title}</h2>
        <p className={styles.text}>{area.description}</p>
        <dl className={styles.list}>
          {area.highlights.map((item) => (
            <div key={item.label} className={styles.row}>
              <dt className={styles.label}>{item.label}</dt>
              <dd className={styles.value}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
