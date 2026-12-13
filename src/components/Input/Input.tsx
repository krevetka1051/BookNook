import { useId, type ComponentPropsWithRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Icon } from '../Icon/Icon'
import styles from './Input.module.css'

export interface InputProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  type?: 'text' | 'email' | 'password'
  label: string
  helperText?: string
  error?: string
  leadingIcon?: LucideIcon
  trailingIcon?: LucideIcon
}

export function Input({ label, helperText, error, leadingIcon, trailingIcon, id, type = 'text', 'aria-describedby': describedBy, ...props }: InputProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const descriptionId = helperText || error ? fieldId + '-description' : undefined
  return (
    <div className={styles.root}>
      <label htmlFor={fieldId}>{label}{props.required && <span aria-hidden="true"> (required)</span>}</label>
      <div className={styles.field}>
        {leadingIcon && <span className={styles.leading}><Icon icon={leadingIcon} size="small" /></span>}
        <input {...props} id={fieldId} type={type} data-leading={Boolean(leadingIcon)} data-trailing={Boolean(trailingIcon)}
          aria-invalid={error ? true : props['aria-invalid']} aria-describedby={[describedBy, descriptionId].filter(Boolean).join(' ') || undefined} />
        {trailingIcon && <span className={styles.trailing}><Icon icon={trailingIcon} size="small" /></span>}
      </div>
      {descriptionId && <small role={error ? 'alert' : undefined} id={descriptionId} className={error ? styles.error : styles.helper}>{error ? 'Error: ' + error : helperText}</small>}
    </div>
  )
}
