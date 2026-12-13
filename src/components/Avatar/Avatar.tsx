import { useState } from 'react'
import { Sun, type LucideIcon } from 'lucide-react'
import { Icon, type Size } from '../Icon/Icon'
import styles from './Avatar.module.css'

export interface AvatarProps {
  name: string
  src?: string
  icon?: LucideIcon
  size?: Size
  decorative?: boolean
}

export function Avatar({ name, src, icon, size = 'medium', decorative }: AvatarProps) {
  const [failed, setFailed] = useState<string>()
  const showPhoto = Boolean(src && src !== failed)
  const label = name.trim() || 'Reader'
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toUpperCase()
  return (
    <span className={`${styles.root} ${styles[size]}`}
      role={decorative || showPhoto ? undefined : 'img'} aria-label={decorative || showPhoto ? undefined : label} aria-hidden={decorative || undefined}>
      {showPhoto ? <img src={src} alt={decorative ? '' : label} onError={() => setFailed(src)} /> : icon ? <Icon icon={icon} size="medium" /> : initials || <Icon icon={Sun} size={size} />}
    </span>
  )
}
