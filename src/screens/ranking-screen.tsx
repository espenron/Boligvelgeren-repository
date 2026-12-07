import { useState } from 'react'
import { Link } from 'react-router'
import { AllocationSheet } from '../components/allocation/allocation-sheet'
import { ApartmentPhoto } from '../components/apartments/apartment-photo'
import { ComparisonTable } from '../components/comparison/comparison-table'
import { PrimaryButton } from '../components/ui/primary-button'
import { StepIndicator } from '../components/ui/step-indicator'
import { getApartmentById } from '../data/apartments'
import { formatArea, formatPrice } from '../lib/format'
import { facingLabels, sunTypeLabels } from '../lib/labels'
import { useFavorites } from '../state/use-favorites'
import type { Apartment } from '../types/apartment'
import { submitSteps } from '../lib/steps'
import styles from './ranking-screen.module.css'

// Step 7 (Figma frame 08): compare and rank the chosen apartments with arrows.
export function RankingScreen() {
  const { rankedIds, moveRanked } = useFavorites()
  const [sheetOpen, setSheetOpen] = useState(false)
  const ranked = rankedIds.map(getApartmentById).filter((a): a is Apartment => a !== undefined)

  if (ranked.length < 2) {
    return (
      <section className={styles.screen}>
        <h1>Sammenlign og ranger</h1>
        <p className={styles.muted}>
          Velg to eller tre boliger under <Link to="/favoritter">Favoritter</Link> for å sammenligne dem.
        </p>
      </section>
    )
  }

  const largest = ranked.reduce((a, b) => (b.areaM2 > a.areaM2 ? b : a))
  const mostSun = ranked.reduce((a, b) => (b.sunHoursJune > a.sunHoursJune ? b : a))
  const cheapest = ranked.reduce((a, b) => (b.priceNok < a.priceNok ? b : a))

  return (
    <section className={styles.screen}>
      <StepIndicator steps={submitSteps} current={0} />
      <h1>Velg rekkefølgen du foretrekker.</h1>

      <div className={styles.info}>
        <strong>ⓘ Slik fordeles boligene</strong>
        <p>
          Boligene fordeles etter medlemstid (ansiennitet). Den som har vært medlem lengst, får velge først.
        </p>
        <button type="button" className={styles.link} onClick={() => setSheetOpen(true)}>
          Se hvordan det fungerer ⌄
        </button>
      </div>

      <p className={styles.muted}>Trykk på pilene for å endre rekkefølgen.</p>
      <ol className={styles.list}>
        {ranked.map((apartment, index) => (
          <li key={apartment.id} className={styles.item}>
            <span className={styles.place}>{index + 1}</span>
            <div className={styles.card}>
              <div className={styles.head}>
                <ApartmentPhoto apartment={apartment} size="thumb" />
                <div>
                  <strong>
                    {apartment.id} · {formatPrice(apartment.priceNok)}
                  </strong>
                  <p>
                    {apartment.bedrooms} soverom · {formatArea(apartment.areaM2)} · {apartment.floor}. etasje
                  </p>
                  <p className={styles.muted}>
                    {sunTypeLabels[apartment.sunType]} · {facingLabels[apartment.facing]}
                  </p>
                </div>
              </div>
              <p className={styles.small}>
                {apartment.bathrooms} bad · {apartment.sunHoursDecember} t sol i stua, des. ·{' '}
                {apartment.sunHoursJune} t direkte sol · Energi {apartment.energyClass}
              </p>
              <Link to={`/boliger/${apartment.id}`} className={styles.seeLink}>
                Se bolig
              </Link>
            </div>
            <div className={styles.arrows}>
              <button
                type="button"
                className={styles.arrow}
                onClick={() => moveRanked(apartment.id, -1)}
                disabled={index === 0}
                aria-label={`Flytt ${apartment.id} opp`}
              >
                ↑
              </button>
              <button
                type="button"
                className={styles.arrow}
                onClick={() => moveRanked(apartment.id, 1)}
                disabled={index === ranked.length - 1}
                aria-label={`Flytt ${apartment.id} ned`}
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>

      <h2>Sammenlign nøkkeltall</h2>
      <p className={styles.muted}>Grønt = beste verdi, også ved lik verdi.</p>
      <ComparisonTable apartments={ranked} />
      <p className={styles.small}>Soltimer gjelder stua. Sol, pris, bad og energimerke er eksempeldata.</p>

      <div className={styles.summary}>
        <strong>Kort oppsummert</strong>
        <p>
          Størst areal: {largest.id} · {formatArea(largest.areaM2)}
        </p>
        <p>
          Mest sol i juni: {mostSun.id} · {mostSun.sunHoursJune} t
        </p>
        <p>
          Lavest pris: {cheapest.id} · {formatPrice(cheapest.priceNok)}
        </p>
      </div>

      <PrimaryButton to="/send">Bekreft rekkefølge →</PrimaryButton>
      <AllocationSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </section>
  )
}
