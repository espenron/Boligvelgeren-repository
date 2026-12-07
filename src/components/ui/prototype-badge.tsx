import styles from './prototype-badge.module.css'

// Must always be visible: the app is a prototype, not a real product.
export function PrototypeBadge() {
  return <span className={styles.badge}>Prototype – ikke et ekte produkt</span>
}
