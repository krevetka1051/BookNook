import type { LucideIcon } from 'lucide-react'
import styles from './Icon.module.css'

export type Size = 'small' | 'medium' | 'large'

export function Icon({ icon: Glyph, size = 'medium' }: { icon: LucideIcon; size?: Size }) {
  return <Glyph className={styles[size]} aria-hidden="true" focusable="false" />
}
