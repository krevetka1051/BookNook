import { useId, useState } from 'react'
import { Star } from 'lucide-react'
import { Icon } from '../Icon/Icon'
import styles from './StarRating.module.css'

const stars = [1, 2, 3, 4, 5] as const
type RatingChoice = typeof stars[number]

export interface StarRatingProps {
  value: number
  onValueChange?: (value: RatingChoice) => void
  disabled?: boolean
  label?: string
  compact?: boolean
  required?: boolean
  error?: string
}

export function StarRating({ value, onValueChange, disabled, label = 'Rating', compact, required, error }: StarRatingProps) {
  const [preview, setPreview] = useState<number>()
  const name = useId()
  const rating = Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0
  const shown = disabled ? rating : preview ?? rating
  const score = rating ? `${Number(rating.toFixed(1))} out of 5` : 'Not rated'
  if (!onValueChange) {
    return (
      <span className={styles.readOnly} role="img" aria-label={`${label}: ${score}`}>
        <span aria-hidden="true" className={styles.stars}>
          {(compact ? [1] : stars).map((star) => (
            <span key={star} className={styles.star} data-filled={compact ? rating > 0 : star <= Math.round(rating)}><Icon icon={Star} size="small" /></span>
          ))}
        </span>
      </span>
    )
  }

  return (
    <fieldset className={styles.group} disabled={disabled}>
      <legend>{label}{required && <span aria-hidden="true"> (required)</span>}</legend>
      <div className={styles.stars} onPointerLeave={() => setPreview(undefined)}>
        {stars.map((star) => (
          <label className={styles.option} key={star} onPointerEnter={() => !disabled && setPreview(star)}>
            <input type="radio" name={name} required={required} aria-invalid={error ? true : undefined}
              aria-describedby={error ? name + '-error' : undefined} checked={rating === star} aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
              onChange={() => { setPreview(undefined); onValueChange(star) }} />
            <span className={styles.star} data-filled={star <= shown}><Icon icon={Star} size="small" /></span>
          </label>
        ))}
      </div>
      {error && <small role="alert" id={name + '-error'}>Error: {error}</small>}
    </fieldset>
  )
}
