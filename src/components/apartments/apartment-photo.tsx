import apartmentA from '../../assets/images/apartment-a.jpg'
import apartmentB from '../../assets/images/apartment-b.jpg'
import apartmentC from '../../assets/images/apartment-c.jpg'
import { roomLabels } from '../../lib/labels'
import type { Apartment, Building, Room } from '../../types/apartment'
import styles from './apartment-photo.module.css'

// Living room photos from the Figma sketch, one per building.
const livingRoomByBuilding: Record<Building, string> = {
  A: apartmentA,
  B: apartmentB,
  C: apartmentC,
}

// Made-up photos of the other rooms (AI-generated in Figma), one per apartment, e.g. rooms/a-201-kitchen.jpg.
const roomIllustrations = import.meta.glob<string>('../../assets/images/rooms/*.jpg', {
  eager: true,
  import: 'default',
})

function getPhoto(apartment: Apartment, room: Room): string {
  const key = `../../assets/images/rooms/${apartment.id.toLowerCase()}-${room}.jpg`
  return roomIllustrations[key] ?? livingRoomByBuilding[apartment.building]
}

interface ApartmentPhotoProps {
  apartment: Apartment
  room?: Room
  size?: 'card' | 'large' | 'thumb'
}

export function ApartmentPhoto({ apartment, room = 'livingRoom', size = 'card' }: ApartmentPhotoProps) {
  return (
    <img
      className={`${styles.photo} ${styles[size]}`}
      src={getPhoto(apartment, room)}
      alt={`Illustrasjon av ${roomLabels[room].toLowerCase()} i ${apartment.id}`}
    />
  )
}
