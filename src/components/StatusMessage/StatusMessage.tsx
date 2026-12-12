import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Icon } from '../Icon/Icon'
import styles from './StatusMessage.module.css'

const messages = {
  success: { icon: CircleCheck, label: 'Success' },
  warning: { icon: TriangleAlert, label: 'Warning' },
  error: { icon: CircleAlert, label: 'Error' },
  info: { icon: Info, label: 'Information' },
}

export interface StatusMessageProps {
  variant: keyof typeof messages
  children: ReactNode
  live?: boolean
}

export function StatusMessage({ variant, children, live }: StatusMessageProps) {
  const { icon, label } = messages[variant]
  return (
    <div className={`${styles.root} ${styles[variant]}`} role={live ? (variant === 'error' ? 'alert' : 'status') : undefined}>
      <Icon icon={icon} />
      <div><strong>{label}.</strong> {children}</div>
    </div>
  )
}
