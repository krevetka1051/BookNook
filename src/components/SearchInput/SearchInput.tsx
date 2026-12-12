import { useId, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import styles from './SearchInput.module.css'

export interface SearchInputProps {
  value: string
  onValueChange: (value: string) => void
  label?: string
  placeholder?: string
  disabled?: boolean
}

export function SearchInput({ value, onValueChange, label = 'Search books', placeholder = 'Title or author', disabled }: SearchInputProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  function clear() {
    onValueChange('')
    input.current?.focus()
  }
  return (
    <div className={styles.root}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.field}>
        <span className={styles.icon}><Icon icon={Search} size="small" /></span>
        <input id={id} ref={input} type="search" value={value} placeholder={placeholder} disabled={disabled}
          onChange={(event) => onValueChange(event.currentTarget.value)} />
        {value && <Button className={styles.clear} variant="ghost" size="small" leadingIcon={X} aria-label="Clear search" onClick={clear} disabled={disabled} />}
      </div>
    </div>
  )
}
