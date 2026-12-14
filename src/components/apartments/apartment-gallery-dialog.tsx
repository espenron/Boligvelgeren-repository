import { useEffect, useRef, useState } from 'react'
import {
  galleryRooms,
  getAdjacentGalleryRoom,
  getGalleryLabel,
  type GalleryRoom,
} from '../../lib/apartment-gallery'
import type { Apartment } from '../../types/apartment'
import { SunExplorer } from '../sun/sun-explorer'
import { ApartmentPhoto } from './apartment-photo'
import { GalleryStage } from './gallery-stage'
import styles from './apartment-gallery-dialog.module.css'

interface ApartmentGalleryDialogProps {
  apartment: Apartment
  room: GalleryRoom
  startWithSun: boolean
  onChange: (room: GalleryRoom) => void
  onClose: () => void
}

export function ApartmentGalleryDialog({
  apartment,
  room,
  startWithSun,
  onChange,
  onClose,
}: ApartmentGalleryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const thumbnailsRef = useRef<HTMLElement>(null)
  const lastPhoto = useRef<GalleryRoom>(room === 'floorPlan' ? 'livingRoom' : room)
  const [zoomed, setZoomed] = useState(false)
  const [showSun, setShowSun] = useState(startWithSun)

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      dialog?.close()
      document.body.style.overflow = previousOverflow
      if (opener?.isConnected) opener.focus()
    }
  }, [])

  useEffect(() => {
    thumbnailsRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [room, showSun])

  function selectRoom(next: GalleryRoom) {
    setShowSun(false)
    setZoomed(false)
    if (next !== 'floorPlan') lastPhoto.current = next
    onChange(next)
  }

  return (
    <dialog
      ref={dialogRef}
      className={showSun ? `${styles.dialog} ${styles.sunMode}` : styles.dialog}
      aria-label={`Bildegalleri for ${apartment.id}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not([disabled]), select, input, summary',
            ),
          ).filter(
            (element) =>
              !element.matches('details:not([open]) button') && element.getClientRects().length > 0,
          )
          const first = controls[0]
          const last = controls[controls.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first?.focus()
          }
        }
        if (
          !showSun &&
          !event.defaultPrevented &&
          !zoomed &&
          (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
        ) {
          event.preventDefault()
          selectRoom(getAdjacentGalleryRoom(room, event.key === 'ArrowRight' ? 1 : -1))
        }
      }}
    >
      <header className={styles.header}>
        <div className={styles.heading}>
          <strong>{apartment.id}</strong>
          <span>Prototype – illustrasjoner</span>
        </div>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Lukk bildegalleriet"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" />
          </svg>
        </button>
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="group" aria-label="Velg bildevisning">
            <button
              type="button"
              aria-pressed={!showSun && room !== 'floorPlan'}
              onClick={() => selectRoom(lastPhoto.current)}
            >
              Galleri
            </button>
            <button
              type="button"
              aria-pressed={!showSun && room === 'floorPlan'}
              onClick={() => selectRoom('floorPlan')}
            >
              Plantegning
            </button>
            <button type="button" aria-pressed={showSun} onClick={() => setShowSun(true)}>
              Sol
            </button>
          </div>
          {!showSun && (
            <button
              type="button"
              className={styles.zoom}
              aria-pressed={zoomed}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? 'Tilpass' : 'Zoom inn'}
            </button>
          )}
        </div>
      </header>
      {showSun ? (
        <div className={styles.sunViewer}>
          <SunExplorer apartment={apartment} />
        </div>
      ) : (
        <>
          <main className={styles.viewer}>
            <GalleryStage
              apartment={apartment}
              room={room}
              onChange={selectRoom}
              onActivate={() => setZoomed(!zoomed)}
              expanded
              zoomed={zoomed}
            />
          </main>
          <nav ref={thumbnailsRef} className={styles.thumbnails} aria-label="Velg bilde">
            {galleryRooms.map((item) => (
              <button
                key={item}
                type="button"
                className={styles.thumbnail}
                aria-label={`Vis ${getGalleryLabel(item).toLowerCase()}`}
                aria-current={item === room ? 'true' : undefined}
                onClick={() => selectRoom(item)}
              >
                <ApartmentPhoto apartment={apartment} room={item} size="thumb" />
                <span>{getGalleryLabel(item)}</span>
              </button>
            ))}
          </nav>
        </>
      )}
    </dialog>
  )
}
