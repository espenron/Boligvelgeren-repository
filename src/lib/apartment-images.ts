import apartmentA from '../assets/images/apartment-a.jpg'
import apartmentB from '../assets/images/apartment-b.jpg'
import apartmentC from '../assets/images/apartment-c.jpg'
import type { Apartment, Building, Room } from '../types/apartment'

// Supplied illustrations take priority; retain the team's room assets as fallbacks.
const images = import.meta.glob<string>('../assets/images/solhagen/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const roomIllustrations = import.meta.glob<string>('../assets/images/rooms/*.jpg', {
  eager: true,
  import: 'default',
})

const livingRoomByBuilding: Record<Building, string> = {
  A: apartmentA,
  B: apartmentB,
  C: apartmentC,
}

export function getApartmentImage(apartment: Apartment, room: Room | 'floorPlan' = 'livingRoom') {
  const id = apartment.id.toLowerCase()
  const filename =
    room === 'floorPlan'
      ? `${id}-floor-plan.png`
      : room === 'livingRoom' || room === 'balcony'
        ? `${id}-living-room.jpg`
        : `${apartment.rooms}-room-${room}.jpg`
  return (
    images[`../assets/images/solhagen/${filename}`] ??
    roomIllustrations[`../assets/images/rooms/${id}-${room}.jpg`] ??
    livingRoomByBuilding[apartment.building]
  )
}
