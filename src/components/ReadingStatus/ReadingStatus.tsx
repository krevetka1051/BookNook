import { BookCheck, BookOpen, Bookmark } from 'lucide-react'
import { useId } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './ReadingStatus.module.css'

const statuses = {
  read: { label: 'Read', icon: BookCheck },
  reading: { label: 'Currently reading', icon: BookOpen },
  want: { label: 'Want to read', icon: Bookmark },
}

export type Status = keyof typeof statuses

export interface ReadingStatusProps {
  value: Status | null
  onValueChange?: (value: Status) => void
  disabled?: boolean
}

export function ReadingStatus({ value, onValueChange, disabled }: ReadingStatusProps) {
  const id = useId()
  if (onValueChange) {
    return (
      <div className={styles.field}>
        <label htmlFor={id}>Reading status</label>
        <select id={id} value={value ?? ''} disabled={disabled} onChange={(event) => onValueChange(event.currentTarget.value as Status)}>
          {!value && <option disabled value="">Add to library</option>}
          {Object.entries(statuses).map(([status, item]) => <option key={status} value={status}>{item.label}</option>)}
        </select>
      </div>
    )
  }
  if (!value) return null
  const { label, icon } = statuses[value]
  return <span className={styles.badge}><Icon icon={icon} size="small" />{label}</span>
}
