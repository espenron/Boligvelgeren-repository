import { useState } from 'react'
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
  const [open, setOpen] = useState<'photos' | 'sun' | null>(null)
  return (
    <div className={styles.gallery}>
      <GalleryStage
        apartment={apartment}
        room={room}
        onChange={onChange}
        onActivate={() => setOpen('photos')}
        onShowSun={() => setOpen('sun')}
        onShowPlan={() => {
          onChange('floorPlan')
          setOpen('photos')
        }}
      />
      {open && (
        <ApartmentGalleryDialog
          apartment={apartment}
          room={room}
          onChange={onChange}
          startWithSun={open === 'sun'}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  )
}
