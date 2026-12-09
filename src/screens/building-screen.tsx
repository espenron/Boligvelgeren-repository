import { Link } from 'react-router'
import projectPhoto from '../assets/images/project.jpg'
import { PrimaryButton } from '../components/ui/primary-button'
import { SecondaryButton } from '../components/ui/secondary-button'
import { apartments, floors } from '../data/apartments'
import { useSearch } from '../state/use-search'
import { emptyFilters } from '../types/filters'
import styles from './building-screen.module.css'

// Step 2 (Figma frame 02): explore the building and pick a floor.
export function BuildingScreen() {
  const { setFilters } = useSearch()

  return (
    <section className={styles.screen}>
      <h1>Finn din plass</h1>
      <p className={styles.lead}>{apartments.length} boliger. Finn den som passer din hverdag.</p>
      <div className={styles.building}>
        <img src={projectPhoto} alt="Illustrasjon av bygget i Solhagen" />
        <span className={styles.badge}>
          {apartments.length} boliger · {Math.min(...apartments.map((a) => a.areaM2))}–
          {Math.max(...apartments.map((a) => a.areaM2))} m²
        </span>
      </div>
      <h2>Velg etasje</h2>
      <div className={styles.floors}>
        {floors.map((floor) => {
          const count = apartments.filter((apartment) => apartment.floor === floor).length
          return (
            <Link
              key={floor}
              to="/boliger"
              className={styles.floor}
              onClick={() => setFilters({ ...emptyFilters, floors: [floor] })}
            >
              <strong>{floor}. etasje</strong>
              <span>
                {count} {count === 1 ? 'bolig' : 'boliger'}
              </span>
            </Link>
          )
        })}
      </div>
      <PrimaryButton to="/boliger">Se alle {apartments.length} boliger →</PrimaryButton>
      <SecondaryButton to="/boliger">Finn med filtre</SecondaryButton>
    </section>
  )
}
