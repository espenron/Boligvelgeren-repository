import { getApartmentImage } from '../../lib/apartment-images'
import { roomLabels } from '../../lib/labels'
import type { Apartment, Room } from '../../types/apartment'
import styles from './apartment-photo.module.css'

interface ApartmentPhotoProps {
  apartment: Apartment
  room?: Room | 'floorPlan'
  size?: 'card' | 'large' | 'thumb'
}

export function ApartmentPhoto({ apartment, room = 'livingRoom', size = 'card' }: ApartmentPhotoProps) {
  const description = room === 'floorPlan' ? 'Plantegningsskisse' : `Illustrasjon: ${roomLabels[room]}`
  return (
    <img
      className={`${styles.photo} ${styles[size]}`}
      src={getApartmentImage(apartment, room)}
      alt={`${description} for ${apartment.id}`}
    />
  )
}
