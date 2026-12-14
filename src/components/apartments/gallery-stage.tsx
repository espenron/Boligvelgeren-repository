import { useEffect, useRef, type PointerEvent } from 'react'
import {
  galleryRooms,
  getAdjacentGalleryRoom,
  getGalleryLabel,
  type GalleryRoom,
} from '../../lib/apartment-gallery'
import type { Apartment } from '../../types/apartment'
import { ApartmentPhoto } from './apartment-photo'
import styles from './gallery-stage.module.css'

interface GalleryStageProps {
  apartment: Apartment
  room: GalleryRoom
  onChange: (room: GalleryRoom) => void
  onActivate: () => void
  onShowPlan?: () => void
  onShowSun?: () => void
  expanded?: boolean
  zoomed?: boolean
}

export function GalleryStage({
  apartment,
  room,
  onChange,
  onActivate,
  onShowPlan,
  onShowSun,
  expanded = false,
  zoomed = false,
}: GalleryStageProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const gesture = useRef<{ x: number; y: number; id: number; scrollX: number; scrollY: number } | null>(null)
  const suppressClick = useRef(false)
  const label = getGalleryLabel(room)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    viewport.scrollTo({
      left: zoomed ? (viewport.scrollWidth - viewport.clientWidth) / 2 : 0,
      top: zoomed ? (viewport.scrollHeight - viewport.clientHeight) / 2 : 0,
    })
  }, [zoomed])

  function startSwipe(event: PointerEvent<HTMLButtonElement>) {
    suppressClick.current = false
    if (!event.isPrimary || event.button !== 0 || (zoomed && event.pointerType !== 'mouse')) return
    gesture.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      scrollX: viewportRef.current?.scrollLeft ?? 0,
      scrollY: viewportRef.current?.scrollTop ?? 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function panImage(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current
    const viewport = viewportRef.current
    if (!zoomed || !start || !viewport || event.pointerId !== start.id) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) + Math.abs(dy) > 8) suppressClick.current = true
    viewport.scrollLeft = start.scrollX - dx
    viewport.scrollTop = start.scrollY - dy
  }

  function finishSwipe(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current
    gesture.current = null
    if (!start || event.pointerId !== start.id || zoomed) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      suppressClick.current = true
      onChange(getAdjacentGalleryRoom(room, dx < 0 ? 1 : -1))
    }
  }

  const activateLabel = expanded
    ? `${zoomed ? 'Tilpass' : 'Forstørr'} ${label.toLowerCase()}`
    : `Åpne bildegalleri: ${label} for ${apartment.id}`

  return (
    <div
      className={`${styles.stage} ${expanded ? styles.expanded : ''}`}
      role="group"
      aria-label={`Bilder av ${apartment.id}`}
    >
      <div ref={viewportRef} className={styles.viewport}>
        <button
          type="button"
          className={`${styles.imageButton} ${room === 'floorPlan' ? styles.floorPlan : ''} ${zoomed ? styles.zoomed : ''}`}
          aria-label={activateLabel}
          aria-haspopup={expanded ? undefined : 'dialog'}
          onPointerDown={startSwipe}
          onPointerMove={panImage}
          onPointerUp={finishSwipe}
          onPointerCancel={() => {
            gesture.current = null
          }}
          onDragStart={(event) => event.preventDefault()}
          onClick={() => {
            if (suppressClick.current) {
              suppressClick.current = false
              return
            }
            onActivate()
          }}
          onKeyDown={(event) => {
            if (zoomed) return
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              onChange(getAdjacentGalleryRoom(room, event.key === 'ArrowRight' ? 1 : -1))
            }
          }}
        >
          <ApartmentPhoto apartment={apartment} room={room} size="large" />
        </button>
      </div>
      <span className={styles.label} role="status" aria-atomic="true">
        {label}
        <span className={styles.srOnly}>
          , bilde {galleryRooms.indexOf(room) + 1} av {galleryRooms.length}
        </span>
      </span>
      {!expanded && (
        <button type="button" className={styles.expandButton} onClick={onActivate} aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6" />
          </svg>
          Åpne i fullskjerm
        </button>
      )}
      {!zoomed && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.previous}`}
            aria-label="Forrige bilde"
            onClick={() => onChange(getAdjacentGalleryRoom(room, -1))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 6-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            aria-label="Neste bilde"
            onClick={() => onChange(getAdjacentGalleryRoom(room, 1))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        </>
      )}
      {onShowPlan && (
        <div className={styles.shortcuts}>
          <button
            type="button"
            className={styles.planShortcut}
            onClick={onShowPlan}
            aria-label="Åpne plantegning"
            aria-haspopup="dialog"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6M8 8h8v8H8z" />
            </svg>
            Plantegning
          </button>
          {onShowSun && (
            <button
              type="button"
              className={styles.planShortcut}
              onClick={onShowSun}
              aria-label="Sol – Følg solen hjem"
              aria-haspopup="dialog"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
              </svg>
              Sol
            </button>
          )}
        </div>
      )}
      <span className={styles.counter} aria-hidden="true">
        {galleryRooms.indexOf(room) + 1} / {galleryRooms.length}
      </span>
    </div>
  )
}
