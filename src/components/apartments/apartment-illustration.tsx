import styles from './apartment-illustration.module.css'

interface ApartmentIllustrationProps {
  apartmentId: string
  sunHoursJune: number
}

// Simple, clearly made-up illustration of a living room with a window.
// More sun hours = more sunlight on the floor. Replace with better illustrations later.
export function ApartmentIllustration({ apartmentId, sunHoursJune }: ApartmentIllustrationProps) {
  const sunWidth = Math.min(sunHoursJune * 14, 160)

  return (
    <svg
      className={styles.image}
      viewBox="0 0 360 200"
      role="img"
      aria-label={`Illustrasjon av stua i ${apartmentId}`}
    >
      <rect width="360" height="200" fill="var(--color-surface)" />
      <rect y="150" width="360" height="50" fill="var(--color-border)" />
      <rect
        x="120"
        y="30"
        width="120"
        height="110"
        rx="4"
        fill="var(--color-primary-light)"
        stroke="var(--color-border)"
        strokeWidth="4"
      />
      <line x1="180" y1="30" x2="180" y2="140" stroke="var(--color-border)" strokeWidth="4" />
      <circle cx="215" cy="60" r="12" fill="var(--color-sun)" />
      <polygon
        points={`120,150 240,150 ${240 + sunWidth / 2},200 ${120 - sunWidth / 2},200`}
        fill="var(--color-sun)"
        opacity="0.7"
      />
      <rect x="30" y="115" width="80" height="35" rx="8" fill="var(--color-text-muted)" opacity="0.5" />
      <rect x="270" y="95" width="10" height="55" fill="var(--color-text-muted)" opacity="0.5" />
      <circle cx="275" cy="90" r="16" fill="var(--color-text-muted)" opacity="0.35" />
    </svg>
  )
}
