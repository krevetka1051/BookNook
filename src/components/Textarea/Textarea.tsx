import { useId, useState, type ComponentPropsWithRef } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  label: string
  helperText?: string
  error?: string
  counter?: boolean
}

export function Textarea({ label, helperText, error, counter, id, value, defaultValue, maxLength, onChange, 'aria-describedby': describedBy, ...props }: TextareaProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const [length, setLength] = useState(String(defaultValue ?? '').length)
  const count = value == null ? length : String(value).length
  const descriptionId = helperText || error ? fieldId + '-description' : undefined
  const counterId = counter ? fieldId + '-counter' : undefined
  return (
    <div className={styles.root}>
      <label htmlFor={fieldId}>{label}{props.required && <span aria-hidden="true"> (required)</span>}</label>
      <textarea {...props} id={fieldId} value={value} defaultValue={defaultValue} maxLength={maxLength}
        aria-invalid={error ? true : props['aria-invalid']} aria-describedby={[describedBy, descriptionId, counterId].filter(Boolean).join(' ') || undefined}
        onChange={(event) => { setLength(event.currentTarget.value.length); onChange?.(event) }} />
      {descriptionId && <small role={error ? 'alert' : undefined} id={descriptionId} className={error ? styles.error : styles.helper}>{error ? 'Error: ' + error : helperText}</small>}
      {counterId && <small id={counterId} className={styles.counter}>{count}{maxLength === undefined ? '' : ' / ' + maxLength} characters</small>}
    </div>
  )
}
