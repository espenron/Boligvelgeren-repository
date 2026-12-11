import { roomLabels } from './labels'

export const galleryRooms = ['livingRoom', 'kitchen', 'bedroom', 'bathroom', 'floorPlan'] as const
export type GalleryRoom = (typeof galleryRooms)[number]

export function getGalleryLabel(room: GalleryRoom) {
  return room === 'floorPlan' ? 'Plantegning' : roomLabels[room]
}

export function getAdjacentGalleryRoom(room: GalleryRoom, direction: number): GalleryRoom {
  return galleryRooms[(galleryRooms.indexOf(room) + direction + galleryRooms.length) % galleryRooms.length]
}
