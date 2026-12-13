import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Modal } from '../components/Modal/Modal'
import { ReviewCard } from '../components/ReviewCard/ReviewCard'
import { ReviewForm } from '../components/ReviewForm/ReviewForm'
import { getBook, readers, type Review } from './data'
import { avatarIcons } from './avatarIcons'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })

export function ReviewList({ reviews }: { reviews: readonly Review[] }) {
  const { state, update } = usePrototype()
  const [message, setMessage] = useState('')
  const [editing, setEditing] = useState<Review>()
  const [deleting, setDeleting] = useState<Review>()
  const editingBook = getBook(editing?.bookId)

  return (
    <div className={styles.stack}>
      <span className="sr-only" role="status">{message}</span>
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
      {editing && editingBook && <ReviewForm book={editingBook} initial={editing} open onClose={() => setEditing(undefined)}
        onPublish={(draft) => {
          update((current) => ({ ...current, reviews: current.reviews.map((review) =>
            review.id === editing.id ? { ...review, finishedOn: undefined, ...draft } : review) }))
          setMessage('Review saved.')
        }} />}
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
