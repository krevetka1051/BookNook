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

export function ReviewForm({ book, open, onClose, onPublish }: ReviewFormProps) {
  const formId = useId()
  const [includeDate, setIncludeDate] = useState(false)
  const [finishedOn, setFinishedOn] = useState('')
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!text.trim()) {
      setError('Enter a review before publishing.')
      event.currentTarget.querySelector('textarea')?.focus()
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
    <Modal title="I read..." open={open} onClose={onClose} className={styles.dialog}
      footer={<Button type="submit" form={formId}>Publish review</Button>}>
      <form id={formId} className={styles.layout} onSubmit={submit}>
        <img className={styles.cover} src={book.coverSrc} alt="" />
        <div className={styles.fields}>
          <h3 className="type-book-title">{book.title}</h3>
          <div className={styles.dateRow}>
            <label className={styles.dateToggle}>
              <input type="checkbox" checked={includeDate} onChange={(event) => {
                const checked = event.currentTarget.checked
                setIncludeDate(checked)
                if (checked && !finishedOn) setFinishedOn(localToday())
              }} />
              Finished reading on
            </label>
            {includeDate && <input type="date" aria-label="Reading completion date" value={finishedOn} required
              onChange={(event) => setFinishedOn(event.currentTarget.value)} />}
          </div>
          <Textarea label="Your review" name="review" rows={5} required value={text} error={error}
            placeholder="Share your thoughts about this book..."
            onChange={(event) => { setText(event.currentTarget.value); setError('') }} />
          <StarRating label="Rating" value={rating} onValueChange={setRating} />
        </div>
      </form>
    </Modal>
  )
}
