import { useId, useState, type FormEvent } from 'react'
import { Button } from '../Button/Button'
import { Modal } from '../Modal/Modal'
import { StarRating } from '../StarRating/StarRating'
import { Textarea } from '../Textarea/Textarea'
import styles from './ReviewForm.module.css'

export interface ReviewDraft {
  text: string
  rating: number
  finishedOn?: string
}

interface ReviewFormProps {
  book: { title: string; coverSrc: string }
  initial?: ReviewDraft
  open: boolean
  onClose: () => void
  onPublish: (review: ReviewDraft) => void
}

function localToday() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function ReviewForm({ book, initial, open, onClose, onPublish }: ReviewFormProps) {
  const formId = useId()
  const [includeDate, setIncludeDate] = useState(Boolean(initial?.finishedOn))
  const [finishedOn, setFinishedOn] = useState(initial?.finishedOn ?? '')
  const [rating, setRating] = useState(initial?.rating ?? 0)
  const [text, setText] = useState(initial?.text ?? '')
  const [error, setError] = useState('')

  const [dateError, setDateError] = useState('')
  const [ratingError, setRatingError] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (includeDate && !event.currentTarget.querySelector<HTMLInputElement>('input[type=date]')?.validity.valid) {
      setDateError('Enter a valid date up to today or uncheck Finished reading on.')
      event.currentTarget.querySelector<HTMLInputElement>('input[type=date]')?.focus()
      return
    }
    if (!text.trim()) {
      setError('Enter a review before publishing.')
      event.currentTarget.querySelector('textarea')?.focus()
      return
    }
    if (!rating) {
      setRatingError(true)
      event.currentTarget.querySelector<HTMLInputElement>('input[type="radio"]')?.focus()
      return
    }
    onPublish({ text: text.trim(), rating, ...(includeDate ? { finishedOn } : {}) })
    setText('')
    setRating(0)
    setIncludeDate(false)
    setFinishedOn('')
    onClose()
  }

  return (
    <Modal title={initial ? 'Edit review' : 'I read...'} open={open} onClose={onClose} className={styles.dialog}
      footer={<Button type="submit" form={formId}>{initial ? 'Save review' : 'Publish review'}</Button>}>
      <form id={formId} className={styles.layout} noValidate onSubmit={submit}>
        <img className={styles.cover} src={book.coverSrc} alt="" />
        <div className={styles.fields}>
          <h3 className="type-book-title">{book.title}</h3>
          <div className={styles.dateRow}>
            <label className={styles.dateToggle}>
              <input type="checkbox" checked={includeDate} onChange={(event) => {
                const checked = event.currentTarget.checked
                setDateError('')
                setIncludeDate(checked)
                if (checked && !finishedOn) setFinishedOn(localToday())
              }} />
              Finished reading on
            </label>
            {includeDate && <label>Completion date (required)
              <input type="date" max={localToday()} value={finishedOn} required
                aria-invalid={dateError ? true : undefined} aria-describedby={dateError ? formId + '-date' : undefined}
                onChange={(event) => { setDateError(''); setFinishedOn(event.currentTarget.value) }} />
            </label>}
            {dateError && <small role="alert" id={formId + '-date'}>Error: {dateError}</small>}
          </div>
          <Textarea label="Your review" name="review" rows={5} required value={text} error={error}
            placeholder="Share your thoughts about this book..."
            onChange={(event) => { setText(event.currentTarget.value); setError('') }} />
          <StarRating label="Rating" required error={ratingError ? 'Choose a rating from 1 to 5 stars.' : undefined} value={rating} onValueChange={(value) => { setRating(value); setRatingError(false) }} />
        </div>
      </form>
    </Modal>
  )
}
