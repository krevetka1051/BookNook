import type { LucideIcon } from 'lucide-react'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import styles from './EmptyState.module.css'

export interface EmptyStateProps {
  title: string
  description: string
  icon?: LucideIcon
  action?: { label: string; onClick: () => void }
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className={styles.root}>
      {icon && <span className={styles.icon}><Icon icon={icon} size="large" /></span>}
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <Button variant="outline" onClick={action.onClick}>{action.label}</Button>}
    </div>
  )
}
