import { Check, X } from 'lucide-react'
import { Button } from '../Button/Button'
import styles from './Tag.module.css'

export interface TagProps {
  label: string
  selected?: boolean
  onSelectedChange?: (selected: boolean) => void
  onRemove?: () => void
}

export function Tag({ label, selected = false, onSelectedChange, onRemove }: TagProps) {
  return (
    <span className={styles.root} data-selected={selected}>
      {onSelectedChange ? (
        <Button variant="ghost" size="small" className={styles.select} aria-pressed={selected} leadingIcon={selected ? Check : undefined}
          onClick={() => onSelectedChange(!selected)}>{label}</Button>
      ) : <span className={styles.label}>{label}</span>}
      {onRemove && <Button variant="ghost" size="small" leadingIcon={X} aria-label={`Remove ${label}`} onClick={onRemove} />}
    </span>
  )
}
