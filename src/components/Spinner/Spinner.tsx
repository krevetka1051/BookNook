import type { Size } from '../Icon/Icon'
import styles from './Spinner.module.css'

export function Spinner({ size = 'medium', label = 'Loading' }: { size?: Size; label?: string }) {
  return (
    <span className={styles.root} role={label ? 'status' : undefined} aria-label={label || undefined} aria-hidden={!label || undefined}>
      {size === 'large' ? (
        <span className={styles.book} aria-hidden="true"><span className={styles.page} /></span>
      ) : <span className={styles[size]} aria-hidden="true" />}
    </span>
  )
}
