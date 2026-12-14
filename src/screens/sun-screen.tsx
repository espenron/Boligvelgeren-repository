import { Link, useParams } from 'react-router'
import { SunExplorer } from '../components/sun/sun-explorer'
import { ActionFooter } from '../components/ui/action-footer'
import { SecondaryButton } from '../components/ui/secondary-button'
import { getApartmentById } from '../data/apartments'
import styles from './sun-screen.module.css'

// Keep shared links from previous test rounds working alongside the gallery.
export function SunScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)

  if (!apartment) {
    return (
      <section>
        <p>Fant ikke boligen.</p>
        <Link to="/boliger">Tilbake til lista</Link>
      </section>
    )
  }

  return (
    <section className={styles.screen}>
      <h1>{apartment.id}</h1>
      <SunExplorer key={apartment.id} apartment={apartment} />
      <ActionFooter>
        <SecondaryButton to={`/boliger/${apartment.id}`}>Tilbake til boligen</SecondaryButton>
      </ActionFooter>
    </section>
  )
}
