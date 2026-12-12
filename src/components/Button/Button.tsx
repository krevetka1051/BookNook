import type { ComponentPropsWithRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Icon, type Size } from '../Icon/Icon'
import { Spinner } from '../Spinner/Spinner'
import styles from './Button.module.css'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: Size
  leadingIcon?: LucideIcon
  trailingIcon?: LucideIcon
  loading?: boolean
}

export function Button({ variant = 'primary', size = 'medium', type = 'button', leadingIcon, trailingIcon, loading, disabled, children, className, ...props }: ButtonProps) {
  return (
    <button {...props} type={type} disabled={disabled} aria-disabled={loading || undefined} aria-busy={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : props.onClick}
      className={[styles.root, styles[variant], styles[size], className].filter(Boolean).join(' ')}>
      {loading ? <Spinner size="small" label="" /> : leadingIcon && <Icon icon={leadingIcon} size="small" />}
      {children}
      {trailingIcon && <Icon icon={trailingIcon} size="small" />}
    </button>
  )
}
