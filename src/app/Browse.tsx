import { BookOpen, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { Avatar } from '../components/Avatar/Avatar'
import { BookCard } from '../components/BookCard/BookCard'
import { CollectionBook } from '../components/CollectionBook/CollectionBook'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { SearchInput } from '../components/SearchInput/SearchInput'
import { Tabs } from '../components/Tabs/Tabs'
import { averageRating, searchBooks, getBook, readers, type Book, type Collection } from './data'
import { avatarIcons } from './avatarIcons'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function BookGrid({ items, showStatus = true, query }: { query?: string; items: readonly Book[]; showStatus?: boolean }) {
  const { state } = usePrototype()
  const suffix = query ? '?' + new URLSearchParams({ q: query }) : ''
  return (
    <div className={styles.bookGrid}>
      {items.map((book) => <BookCard key={book.id} {...book} rating={averageRating(state.reviews, book.id)} href={`/books/${book.id}${suffix}`}
        readingStatus={showStatus ? state.statuses[book.id] : undefined} />)}
    </div>
  )
}

export function CollectionGrid({ items }: { items: readonly Collection[] }) {
  return (
    <div className={styles.collectionGrid}>
      {items.map((collection) => (
        <CollectionBook key={collection.id} name={collection.name} description={collection.description}
          href={`/library/collections/${collection.id}`} bookCount={collection.bookIds.length}
          covers={collection.bookIds.flatMap((id) => getBook(id)?.coverSrc ?? [])} />
      ))}
    </div>
  )
}

export function ExploreScreen() {
  const { state } = usePrototype()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const tab = params.get('tab') === 'readers' ? 'readers' : 'books'
  const term = query.trim().toLocaleLowerCase()
  const matchingBooks = searchBooks(query)
  const matchingReaders = [state.me, ...readers].filter((reader) => reader.username.toLocaleLowerCase().includes(term))

  function setQuery(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
  }

  return (
    <div className={styles.screen}>
      <header className={styles.stack}>
        <h1>Explore</h1>
        <p className={styles.muted}>Find a book for your shelf or a reader to follow.</p>
        <search className={styles.search}><SearchInput label="Search BookNook" placeholder="Book title, author, or reader" value={query} onValueChange={setQuery} />
          <span className="sr-only" role="status">
            {tab === 'books' ? matchingBooks.length : matchingReaders.length} {tab} found
          </span>
        </search>
      </header>
      <Tabs label="Explore results" value={tab} onValueChange={(value) => {
        const next = new URLSearchParams(params)
        if (value === 'books') next.delete('tab')
        else next.set('tab', value)
        setParams(next)
      }} tabs={[
        { id: 'books', label: 'Books', content: matchingBooks.length
          ? <BookGrid items={matchingBooks} query={query} />
          : <EmptyState title="No books found" description="Try a different title or author." icon={BookOpen} /> },
        { id: 'readers', label: 'Readers', content: matchingReaders.length
          ? <ul className={styles.readerGrid}>{matchingReaders.map((reader) => (
            <li key={reader.id}><Link className={styles.reader} to={reader.id === 'me' ? '/profile' : `/profile/${reader.id}`}>
              <Avatar name={reader.username} icon={avatarIcons[reader.avatar]} decorative />
              <span className={styles.readerText}><strong>{reader.username}</strong><span className={styles.readerBio}>{reader.bio}</span></span>
            </Link></li>
          ))}</ul>
          : <EmptyState title="No readers found" description="Try a different username." icon={Search} /> },
      ]} />
    </div>
  )
}
