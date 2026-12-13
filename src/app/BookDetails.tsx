import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Button } from '../components/Button/Button'
import { ReadingStatus } from '../components/ReadingStatus/ReadingStatus'
import { ReviewForm } from '../components/ReviewForm/ReviewForm'
import { StarRating } from '../components/StarRating/StarRating'
import { Tag } from '../components/Tag/Tag'
import { NotFoundScreen } from './Access'
import { getBook, type Book } from './data'
import { ReviewList } from './Reviews'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function BookDetailsScreen() {
  const { bookId } = useParams()
  const book = getBook(bookId)
  return book ? <BookDetails key={book.id} book={book} /> : <NotFoundScreen />
}

function BookDetails({ book }: { book: Book }) {
  const { state, update } = usePrototype()
  const [reviewOpen, setReviewOpen] = useState(false)
  const [published, setPublished] = useState(false)
  const reviews = state.reviews.filter((review) => review.bookId === book.id)

  return (
    <div className={styles.screen}>
      <Link to="/explore">Explore books</Link>
      <section className={styles.bookDetail} aria-labelledby="book-title">
        <img className={styles.detailCover} src={book.coverSrc} alt="" />
        <div className={styles.stack}>
          <h1 id="book-title">{book.title}</h1>
          <p className={styles.muted}>By {book.author}</p>
          <div className={styles.actions}>{book.genres.map((genre) => <Tag key={genre} label={genre} />)}</div>
          <div className={styles.actions}>
            <StarRating value={book.rating} label="Average rating" />
            <span className={styles.muted}>Average rating</span>
          </div>
          <p>{book.description}</p>
          <div className={styles.actions}>
            <ReadingStatus value={state.statuses[book.id] ?? 'want'}
              onValueChange={(status) => update((current) => ({ ...current, statuses: { ...current.statuses, [book.id]: status } }))} />
            <Button onClick={() => { setPublished(false); setReviewOpen(true) }}>Write a review</Button>
          </div>
        </div>
      </section>
      <section className={styles.stack} aria-labelledby="book-reviews">
        <h2 id="book-reviews">Reviews</h2>
        {published && <p role="status">Your review was published.</p>}
        <ReviewList reviews={reviews} />
      </section>
      <ReviewForm book={book} open={reviewOpen} onClose={() => setReviewOpen(false)} onPublish={(draft) => {
        const review = { ...draft, id: crypto.randomUUID(), bookId: book.id, readerId: state.me.id, date: new Date().toISOString() }
        update((current) => ({ ...current, reviews: [review, ...current.reviews] }))
        setPublished(true)
      }} />
    </div>
  )
}
