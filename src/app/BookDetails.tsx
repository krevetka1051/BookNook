import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Button } from '../components/Button/Button'
import { CollectionForm, ShelfControl } from './Library'
import { Modal } from '../components/Modal/Modal'
import { StatusMessage } from '../components/StatusMessage/StatusMessage'
import { StarRating } from '../components/StarRating/StarRating'
import { Tag } from '../components/Tag/Tag'
import { NotFoundScreen } from './Access'
import { averageRating, getBook, type Book } from './data'
import { ReviewEditor, ReviewList } from './Reviews'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function BookDetailsScreen() {
  const { bookId } = useParams()
  const book = getBook(bookId)
  return book ? <BookDetails key={book.id} book={book} /> : <NotFoundScreen resource="book" />
}

function BookDetails({ book }: { book: Book }) {
  const { state, update } = usePrototype()
  const [params, setParams] = useSearchParams()
  const reviewOpen = params.get('review') === '1'
  const [collectionDialog, setCollectionDialog] = useState<'add' | 'create'>()
  const [message, setMessage] = useState('')
  const personal = state.collections.filter((item) => item.ownerId === state.me.id)
  const query = params.get('q')
  function toggleReview(open: boolean) {
    const next = new URLSearchParams(params)
    if (open) next.set('review', '1')
    else next.delete('review')
    setParams(next, { replace: true })
  }
  const rating = averageRating(state.reviews, book.id)
  const [published, setPublished] = useState<string>()
  const reviews = state.reviews.filter((review) => review.bookId === book.id)

  const showSuccess = reviews.some((review) => review.id === published)

  return (
    <div className={styles.screen}>
      {query ? <Link to={'/explore?' + new URLSearchParams({ q: query })}>Back to search results</Link>
        : <Link to="/explore">Explore books</Link>}
      <section className={styles.bookDetail} aria-labelledby="book-title">
        <img className={styles.detailCover} src={book.coverSrc} alt={book.coverAlt} />
        <div className={styles.stack}>
          <h1 id="book-title">{book.title}</h1>
          <p className={styles.muted}>By {book.author}</p>
          <div className={styles.actions}>{book.genres.map((genre) => <Tag key={genre} label={genre} />)}</div>
          <div className={styles.actions}>
            <span aria-hidden="true"><StarRating value={rating} label="Average rating" /></span>
            <span className={styles.muted}>{rating ? 'Average rating: ' + rating.toFixed(1) + ' / 5' : 'Not rated yet'}</span>
          </div>
          <p>{book.description}</p>
          <div className={styles.actions}>
            <ShelfControl bookId={book.id} onChange={setMessage} />
            <Button variant="outline" onClick={() => setCollectionDialog('add')}>Add to collection</Button>
            <Button onClick={() => { setPublished(undefined); toggleReview(true) }}>Write a review</Button>
          </div>
          {message && <StatusMessage variant="success" live>{message}</StatusMessage>}
        </div>
      </section>
      <Modal title="Add to collection" open={collectionDialog === 'add'} onClose={() => setCollectionDialog(undefined)}>
        <div className={styles.stack}>
          {personal.map((item) => item.bookIds.includes(book.id)
            ? <Button key={item.id} variant="outline" disabled>{item.name} (Already added)</Button>
            : <Button key={item.id} variant="outline" onClick={() => {
              update((current) => ({ ...current, collections: current.collections.map((target) =>
                target.id === item.id && !target.bookIds.includes(book.id)
                  ? { ...target, bookIds: [...target.bookIds, book.id] } : target) }))
              setCollectionDialog(undefined)
              setMessage(`Added to ${item.name}.`)
            }}>{item.name}</Button>)}
          {!personal.length && <p>Create your first collection.</p>}
          <Button onClick={() => setCollectionDialog('create')}>Create collection</Button>
        </div>
      </Modal>
      <CollectionForm open={collectionDialog === 'create'} onClose={() => setCollectionDialog(undefined)} onSave={(name, description) => {
        const item = { id: crypto.randomUUID(), ownerId: state.me.id, name, description, bookIds: [book.id] }
        update((current) => ({ ...current, collections: [...current.collections, item] }))
        setCollectionDialog(undefined)
        setMessage(`Added to ${name}.`)
      }} />
      <section className={styles.stack} aria-labelledby="book-reviews">
        <h2 id="book-reviews">Reviews</h2>
        <p className={showSuccess ? undefined : 'sr-only'} role="status">{showSuccess && 'Your review was published.'}</p>
        <ReviewList reviews={reviews} />
      </section>
      {reviewOpen && <ReviewEditor book={book} onClose={() => toggleReview(false)}
        onSaved={(id, edited) => {
          if (edited) setMessage('Review updated.')
          else setPublished(id)
        }} />}
    </div>
  )
}
