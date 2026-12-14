import { Link, useNavigate, useParams } from 'react-router'
import { SunExplorer } from '../components/sun/sun-explorer'
import { ActionFooter } from '../components/ui/action-footer'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import styles from './sun-screen.module.css'

// "Følg solen hjem" as its own page inside the phone, opened from the Sol button on the apartment page.
export function SunScreen() {
  const { apartmentId = '' } = useParams()
  const navigate = useNavigate()
  const apartment = getApartmentById(apartmentId)

  if (!apartment) {
    return (
      <section>
        <p>Fant ikke boligen.</p>
        <Link to="/boliger">Tilbake til lista</Link>
      </section>
    )
  }

  const apartmentPath = `/boliger/${apartment.id}`

  // Go back in history when we came from the apartment page, so the gallery keeps its place.
  function goBack() {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate(apartmentPath, { replace: true })
  }

  return (
    <section className={styles.screen}>
      <header className={styles.header}>
        <button type="button" className={styles.back} onClick={goBack}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
          Tilbake til {apartment.id}
        </button>
        <h1>Sol i {apartment.id}</h1>
      </header>
      <div className={styles.explorer}>
        <SunExplorer key={apartment.id} apartment={apartment} />
      </div>
      <ActionFooter>
        <SecondaryButton onClick={goBack}>Tilbake til boligen</SecondaryButton>
      </ActionFooter>
    </section>
  )
}
