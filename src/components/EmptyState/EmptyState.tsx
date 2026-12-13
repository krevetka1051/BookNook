import type { LucideIcon } from 'lucide-react'
import { DestinationLink } from '../shared/DestinationLink'
import buttons from '../Button/Button.module.css'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import styles from './EmptyState.module.css'

export interface EmptyStateProps {
  title: string
  description: string
  icon?: LucideIcon
  page?: boolean
  action?: { label: string; onClick: () => void } | { label: string; href: string }
}

export function EmptyState({ title, description, icon, action, page }: EmptyStateProps) {
  return (
    <div className={styles.root}>
      {icon && <span className={styles.icon}><Icon icon={icon} size="large" /></span>}
      {page ? <h1>{title}</h1> : <h3>{title}</h3>}
      <p>{description}</p>
      {action && ('href' in action
        ? <DestinationLink href={action.href} className={buttons.link}>{action.label}</DestinationLink>
        : <Button variant="outline" onClick={action.onClick}>{action.label}</Button>)}
    </div>
  )
}
