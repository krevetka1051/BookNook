import { useBlocker } from 'react-router'
import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Modal } from '../components/Modal/Modal'
import { ReviewCard } from '../components/ReviewCard/ReviewCard'
import { DiscardReview, ReviewForm, type ReviewDraft } from '../components/ReviewForm/ReviewForm'
import { getBook, readers, type Book, type Review } from './data'
import { avatarIcons } from './avatarIcons'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })

interface EditorProps {
  book: Book
  initial?: Review
  onClose: () => void
  onSaved: (id: string, edited: boolean) => void
}

export function ReviewEditor({ book, initial, onClose, onSaved }: EditorProps) {
  const { state, update } = usePrototype()
  const [editing, setEditing] = useState(initial)
  const [duplicate, setDuplicate] = useState<Review>()
  const [dirty, setDirty] = useState(false)
  const blocker = useBlocker(({ historyAction }) => dirty && historyAction === 'POP')

  useEffect(() => {
    if (!dirty) return
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function save(draft: ReviewDraft): void | false {
    const match = state.reviews.find((review) =>
      review.id !== editing?.id && review.readerId === state.me.id && review.bookId === book.id &&
      review.text.trim() === draft.text && review.rating === draft.rating && review.finishedOn === draft.finishedOn)
    if (match) {
      setDuplicate(match)
      return false
    }
    const saved = editing
      ? { ...editing, finishedOn: undefined, ...draft }
      : { ...draft, id: crypto.randomUUID(), bookId: book.id, readerId: state.me.id, date: new Date().toISOString() }
    update((current) => ({ ...current, reviews: editing
      ? current.reviews.map((review) => review.id === saved.id ? saved : review)
      : [saved, ...current.reviews] }))
    onSaved(saved.id, Boolean(editing))
  }

  return <>
    <ReviewForm key={editing?.id ?? 'new'} book={book} initial={editing} open onDirtyChange={setDirty}
      onClose={onClose} onPublish={save} />
    <Modal title="Review already published" open={Boolean(duplicate)} onClose={() => setDuplicate(undefined)}
      footer={<>
        <Button variant="outline" onClick={() => setDuplicate(undefined)}>Keep editing</Button>
        <Button onClick={() => { setEditing(duplicate); setDuplicate(undefined) }}>Edit existing review</Button>
      </>}>
      <p>You already posted this review for {book.title}. We kept the original review and did not count your rating again.</p>
    </Modal>
    {blocker.state === 'blocked' && <DiscardReview open onKeep={blocker.reset} onDiscard={blocker.proceed} />}
  </>
}

export function ReviewList({ reviews }: { reviews: readonly Review[] }) {
  const { state, update } = usePrototype()
  const [message, setMessage] = useState('')
  const [editing, setEditing] = useState<Review>()
  const [deleting, setDeleting] = useState<Review>()
  const editingBook = getBook(editing?.bookId)

  return (
    <div className={styles.stack}>
      <p className={message ? undefined : 'sr-only'} role="status">{message}</p>
      {!reviews.length && <EmptyState title="No reviews yet" description="Published reviews will appear here." icon={MessageCircle} />}
      {reviews.map((review) => {
        const reader = review.readerId === state.me.id ? state.me : readers.find((item) => item.id === review.readerId)
        const book = getBook(review.bookId)
        if (!reader || !book) return null
        return <ReviewCard key={review.id} username={reader.username} avatarIcon={avatarIcons[reader.avatar]}
          authorHref={reader.id === 'me' ? '/profile' : `/profile/${reader.id}`} bookHref={`/books/${book.id}`}
          date={review.date} dateLabel={dateFormatter.format(new Date(review.date))} bookTitle={book.title} rating={review.rating}
          text={review.text} liked={state.liked.includes(review.id)}
          onLikedChange={(liked) => update((current) => ({
            ...current,
            liked: liked ? [...new Set([...current.liked, review.id])] : current.liked.filter((id) => id !== review.id),
          }))}
          ownReview={reader.id === state.me.id ? {
            onEdit: () => { setMessage(''); setEditing(review) },
            onDelete: () => { setMessage(''); setDeleting(review) },
          } : undefined} />
      })}
      {editing && editingBook && <ReviewEditor book={editingBook} initial={editing}
        onClose={() => setEditing(undefined)} onSaved={() => setMessage('Review updated.')} />}
      <Modal title="Delete review?" open={Boolean(deleting)} onClose={() => setDeleting(undefined)}
        footer={<><Button variant="outline" onClick={() => setDeleting(undefined)}>Cancel</Button><Button variant="danger" onClick={() => {
          update((current) => ({
            ...current,
            reviews: current.reviews.filter((review) => review.id !== deleting?.id),
            liked: current.liked.filter((id) => id !== deleting?.id),
          }))
          setMessage('Review deleted.')
          setDeleting(undefined)
        }}>Delete review</Button></>}>
        <p>This review will be removed from the book and your publications.</p>
      </Modal>
    </div>
  )
}
