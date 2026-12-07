import { Link, useParams } from 'react-router'
import { getApartmentById } from '../data/apartments'
import { formatArea, formatPrice } from '../lib/format'
import { sunTypeLabels, viewTypeLabels } from '../lib/labels'

// Step 4: the page for one apartment. The light module can be built as its own component
// in components/sun/ and used here.
export function ApartmentDetailScreen() {
  const { apartmentId = '' } = useParams()
  const apartment = getApartmentById(apartmentId)

  if (!apartment) {
    return (
      <section>
        <p>Fant ikke boligen.</p>
        <Link to="/boliger">← Tilbake til lista</Link>
      </section>
    )
  }

  return (
    <section>
      <Link to="/boliger">← Tilbake til lista</Link>
      <h2>Leilighet {apartment.id}</h2>
      <ul>
        <li>Pris: {formatPrice(apartment.priceNok)}</li>
        <li>
          {formatArea(apartment.areaM2)} · {apartment.rooms} rom · {apartment.bedrooms} soverom ·{' '}
          {apartment.bathrooms} bad
        </li>
        <li>
          Bygg {apartment.building}, {apartment.floor}. etasje · Utsikt: {viewTypeLabels[apartment.view]}
        </li>
        <li>
          {sunTypeLabels[apartment.sunType]}: {apartment.sunHoursJune} timer i juni,{' '}
          {apartment.sunHoursDecember} timer i desember
        </li>
      </ul>
    </section>
  )
}
