import apartmentA from '../../assets/images/apartment-a.jpg'
import apartmentB from '../../assets/images/apartment-b.jpg'
import apartmentC from '../../assets/images/apartment-c.jpg'
import type { Apartment, Building } from '../../types/apartment'
import styles from './apartment-photo.module.css'

// Illustration photos from the Figma sketch, one per building for now.
// TODO: one photo per apartment and room when the originals are exported from Figma.
const photoByBuilding: Record<Building, string> = { A: apartmentA, B: apartmentB, C: apartmentC }

interface ApartmentPhotoProps {
  apartment: Apartment
  size?: 'card' | 'large' | 'thumb'
}

export function ApartmentPhoto({ apartment, size = 'card' }: ApartmentPhotoProps) {
  return (
    <img
      className={`${styles.photo} ${styles[size]}`}
      src={photoByBuilding[apartment.building]}
      alt={`Illustrasjon av stua i ${apartment.id}`}
    />
  )
}
