import { useId, useState } from 'react'
import { BookOpen, Bookmark, Plus } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { BookCard } from '../components/BookCard/BookCard'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Input } from '../components/Input/Input'
import { Modal } from '../components/Modal/Modal'
import { ReadingStatus } from '../components/ReadingStatus/ReadingStatus'
import { Tabs } from '../components/Tabs/Tabs'
import { Textarea } from '../components/Textarea/Textarea'
import { NotFoundScreen } from './Access'
import { BookGrid, CollectionGrid } from './Browse'
import { books, readers, type Collection } from './data'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

const readingLists = [
  { id: 'read', label: 'Read' },
  { id: 'reading', label: 'Currently reading' },
  { id: 'want', label: 'Want to read' },
] as const

export function LibraryScreen() {
  const { state, update } = usePrototype()
  const [params, setParams] = useSearchParams()
  const [createOpen, setCreateOpen] = useState(false)
  const navigate = useNavigate()
  const collections = state.collections.filter((collection) => collection.ownerId === state.me.id)

  return (
    <div className={styles.screen}>
      <header className={styles.stack}><h1>My library</h1><p className={styles.muted}>Keep track of your reading and make shelves of your own.</p></header>
      <Tabs label="Library shelves" value={params.get('tab') ?? 'read'} onValueChange={(tab) => setParams({ tab })} tabs={[
        ...readingLists.map(({ id, label }) => {
          const items = books.filter((book) => state.statuses[book.id] === id)
          return { id, label, content: items.length ? (
            <div className={styles.bookGrid}>{items.map((book) => (
              <div className={styles.stack} key={book.id}>
                <BookCard {...book} href={`/books/${book.id}`} />
                <ReadingStatus value={id} onValueChange={(status) => update((current) => ({
                  ...current, statuses: { ...current.statuses, [book.id]: status },
                }))} />
              </div>
            ))}</div>
          ) : <EmptyState title="This reading list is empty" description="Set a reading status on any book to add it to a list." icon={BookOpen}
            action={{ label: 'Explore books', onClick: () => navigate('/explore') }} /> }
        }),
        { id: 'collections', label: 'Collections', content: <div className={styles.stack}>
          {collections.length ? <>
            <div><Button leadingIcon={Plus} onClick={() => setCreateOpen(true)}>Create collection</Button></div>
            <CollectionGrid items={collections} />
          </> : <EmptyState title="No collections yet" description="Group your favorite books into a collection." icon={Bookmark}
            action={{ label: 'Create collection', onClick: () => setCreateOpen(true) }} />}
        </div> },
      ]} />
      <CreateCollection open={createOpen} onClose={() => setCreateOpen(false)} onCreate={(name, description) => {
        const collection = { id: crypto.randomUUID(), ownerId: state.me.id, name, description, bookIds: [] }
        update((current) => ({ ...current, collections: [...current.collections, collection] }))
        setCreateOpen(false)
      }} />
    </div>
  )
}

function CreateCollection({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (name: string, description: string) => void }) {
  const id = useId()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  function reset() { setName(''); setDescription(''); setError('') }

  return (
    <Modal title="Create collection" open={open} onClose={() => { reset(); onClose() }}
      footer={<Button type="submit" form={id}>Create collection</Button>}>
      <form id={id} className={styles.stack} onSubmit={(event) => {
        event.preventDefault()
        if (!name.trim()) { setError('Enter a collection name.'); return }
        onCreate(name.trim(), description.trim())
        reset()
      }}>
        <Input label="Collection name" value={name} required maxLength={80} error={error} onChange={(event) => { setName(event.currentTarget.value); setError('') }} />
        <Textarea label="Description (optional)" value={description} rows={3} maxLength={280} onChange={(event) => setDescription(event.currentTarget.value)} />
      </form>
    </Modal>
  )
}

export function CollectionScreen() {
  const { state } = usePrototype()
  const { collectionId } = useParams()
  const collection = state.collections.find((item) => item.id === collectionId)
  return collection ? <CollectionDetails key={collection.id} collection={collection} /> : <NotFoundScreen />
}

function CollectionDetails({ collection }: { collection: Collection }) {
  const { state, update } = usePrototype()
  const [selection, setSelection] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const own = collection.ownerId === state.me.id
  const owner = readers.find((reader) => reader.id === collection.ownerId)
  const included = books.filter((book) => collection.bookIds.includes(book.id))
  const available = books.filter((book) => !collection.bookIds.includes(book.id))

  function changeBook(bookId: string, add: boolean) {
    const book = books.find((item) => item.id === bookId)
    if (!own || !book) return
    update((current) => ({ ...current, collections: current.collections.map((item) => {
      if (item.id !== collection.id) return item
      const bookIds = add ? [...new Set([...item.bookIds, bookId])] : item.bookIds.filter((id) => id !== bookId)
      return { ...item, bookIds }
    }) }))
    setAnnouncement(add ? `${book.title} added.` : `${book.title} removed.`)
    setSelection('')
  }

  return (
    <div className={styles.screen}>
      <Link to={own ? '/library?tab=collections' : `/profile/${collection.ownerId}?tab=collections`}>{own ? 'My collections' : `Collections by ${owner?.username ?? 'this reader'}`}</Link>
      <header className={styles.stack}><h1>{collection.name}</h1>{collection.description && <p className={styles.muted}>{collection.description}</p>}</header>
      {own && (available.length ? (
        <form className={styles.actions} onSubmit={(event) => { event.preventDefault(); changeBook(selection, true) }}>
          <label className={styles.stack}>Choose a book
            <select value={selection} onChange={(event) => setSelection(event.currentTarget.value)} required>
              <option value="">Select a book</option>
              {available.map((book) => <option key={book.id} value={book.id}>{book.title}</option>)}
            </select>
          </label>
          <Button type="submit" leadingIcon={Plus}>Add book</Button>
        </form>
      ) : <p className={styles.muted}>Every book in the catalog is in this collection.</p>)}
      {announcement && <p role="status">{announcement}</p>}
      {!included.length ? <EmptyState title="This collection is empty" description={own ? 'Choose a book above to start filling this collection.' : 'Books will appear when the owner adds them.'} icon={Bookmark} />
        : own ? <div className={styles.bookGrid}>{included.map((book) => (
          <div className={styles.stack} key={book.id}>
            <BookCard {...book} href={`/books/${book.id}`} readingStatus={state.statuses[book.id]} />
            <Button variant="outline" aria-label={`Remove ${book.title} from collection`} onClick={() => changeBook(book.id, false)}>Remove book</Button>
          </div>
        ))}</div> : <BookGrid items={included} showStatus={false} />}
    </div>
  )
}
