import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { GalleryRoom } from '../../lib/apartment-gallery'
import type { Apartment } from '../../types/apartment'
import { GalleryStage } from './gallery-stage'
import { ApartmentGalleryDialog } from './apartment-gallery-dialog'
import styles from './apartment-gallery.module.css'

interface ApartmentGalleryProps {
  apartment: Apartment
  room: GalleryRoom
  onChange: (room: GalleryRoom) => void
}

export function ApartmentGallery({ apartment, room, onChange }: ApartmentGalleryProps) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  // The sun view is its own page inside the phone, so the back button returns here.
  const showSun = () => navigate(`/boliger/${apartment.id}/sol`)
  return (
    <div className={styles.gallery}>
      <GalleryStage
        apartment={apartment}
        room={room}
        onChange={onChange}
        onActivate={() => setOpen(true)}
        onShowSun={showSun}
        onShowPlan={() => {
          onChange('floorPlan')
          setOpen(true)
        }}
      />
      {open && (
        <ApartmentGalleryDialog
          apartment={apartment}
          room={room}
          onChange={onChange}
          onShowSun={showSun}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}
