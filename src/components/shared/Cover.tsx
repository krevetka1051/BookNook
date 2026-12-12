import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import { Icon } from '../Icon/Icon'
import styles from './Cover.module.css'

export function Cover({ src, className }: { src?: string; className?: string }) {
  const [failed, setFailed] = useState<string>()
  return (
    <span aria-hidden="true" className={[styles.root, className].filter(Boolean).join(' ')}>
      {src && src !== failed
        ? <img src={src} alt="" loading="lazy" onError={() => setFailed(src)} />
        : <Icon icon={BookOpen} />}
    </span>
  )
}
