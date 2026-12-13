import { useId, useState } from 'react'
import { BookOpen, Bookmark, Plus } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { BookCard } from '../components/BookCard/BookCard'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Input } from '../components/Input/Input'
import { Modal } from '../components/Modal/Modal'
import { ReadingStatus } from '../components/ReadingStatus/ReadingStatus'
import { StatusMessage } from '../components/StatusMessage/StatusMessage'
import { Tabs } from '../components/Tabs/Tabs'
import { Textarea } from '../components/Textarea/Textarea'
import { NotFoundScreen } from './Access'
import { BookGrid, CollectionGrid } from './Browse'
import { averageRating, books, getBook, readers, type Collection } from './data'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function ShelfControl({ bookId, onChange }: { bookId: string; onChange: (message: string) => void }) {
  const { state, update } = usePrototype()
  const status = state.statuses[bookId]
  const title = getBook(bookId)?.title
  const selectId = useId()
  function restoreFocus() {
    const select = document.getElementById(selectId)
    const panel = select?.closest<HTMLElement>('[role=tabpanel]')
    if (panel) panel.focus()
    else select?.focus()
  }
  return <>
    <ReadingStatus id={selectId} bookTitle={title} value={status ?? null} onValueChange={(value) => {
      restoreFocus()
      const shelf = readingLists.find((list) => list.id === value)
      onChange(title + (status ? ' moved to ' : ' added to ') + shelf?.label + '.')
      update((current) => ({ ...current, statuses: { ...current.statuses, [bookId]: value } }))
    }} />
    {status && <Button variant="ghost" size="small" aria-label={`Remove from library: ${title}`} onClick={() => {
      restoreFocus()
      onChange(title + ' removed from your library. Collection membership is unchanged.')
      update((current) => {
        const statuses = { ...current.statuses }
        delete statuses[bookId]
        return { ...current, statuses }
      })
    }}>Remove from library</Button>}
  </>
}

const readingLists = [
  { id: 'read', label: 'Read' },
  { id: 'reading', label: 'Currently reading' },
  { id: 'want', label: 'Want to read' },
] as const

export function LibraryScreen() {
  const { state, update } = usePrototype()
  const [params, setParams] = useSearchParams()
  const [feedback, setFeedback] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const collections = state.collections.filter((collection) => collection.ownerId === state.me.id)

  return (
    <div className={styles.screen}>
      <header className={styles.stack}><h1>My library</h1><p className={styles.muted}>Choose one reading status per book. A book can also belong to several collections. Removing it from a reading list keeps it in your collections.</p></header>
      {feedback && <StatusMessage variant="success" live>{feedback}</StatusMessage>}
      <Tabs label="Library shelves" value={params.get('tab') ?? 'read'} onValueChange={(tab) => { setFeedback(''); setParams({ tab }) }} tabs={[
        ...readingLists.map(({ id, label }) => {
          const items = books.filter((book) => state.statuses[book.id] === id)
          return { id, label, content: items.length ? (
            <div className={styles.bookGrid}>{items.map((book) => (
              <div className={styles.stack} key={book.id}>
                <BookCard {...book} rating={averageRating(state.reviews, book.id)} href={`/books/${book.id}`} />
                <ShelfControl bookId={book.id} onChange={setFeedback} />
              </div>
            ))}</div>
          ) : <EmptyState title="This reading list is empty" description="Set a reading status on any book to add it to a list." icon={BookOpen}
            action={{ label: 'Explore books', href: '/explore' }} /> }
        }),
        { id: 'collections', label: 'Collections', content: <div className={styles.stack}>
          {collections.length ? <>
            <div><Button leadingIcon={Plus} onClick={() => setCreateOpen(true)}>Create collection</Button></div>
            <CollectionGrid items={collections} />
          </> : <EmptyState title="No collections yet" description="Group your favorite books into a collection." icon={Bookmark}
            action={{ label: 'Create collection', onClick: () => setCreateOpen(true) }} />}
        </div> },
      ]} />
      <CollectionForm open={createOpen} onClose={() => setCreateOpen(false)} onSave={(name, description) => {
        const collection = { id: crypto.randomUUID(), ownerId: state.me.id, name, description, bookIds: [] }
        update((current) => ({ ...current, collections: [...current.collections, collection] }))
        setFeedback(`Collection created: ${name}`)
        setCreateOpen(false)
      }} />
    </div>
  )
}

export function CollectionForm({ collection, open, onClose, onSave }: { collection?: Collection; open: boolean; onClose: () => void; onSave: (name: string, description: string) => void }) {
  const { state } = usePrototype()
  const id = useId()
  const [name, setName] = useState(collection?.name ?? '')
  const [description, setDescription] = useState(collection?.description ?? '')
  const [error, setError] = useState('')

  function reset() { setName(''); setDescription(''); setError('') }

  return (
    <Modal title={collection ? 'Edit collection' : 'Create collection'} open={open} onClose={() => { reset(); onClose() }}
      footer={<Button type="submit" form={id}>{collection ? 'Save collection' : 'Create collection'}</Button>}>
      <form id={id} className={styles.stack} noValidate onSubmit={(event) => {
        event.preventDefault()
        const duplicate = state.collections.some((item) =>
          item.ownerId === state.me.id && item.id !== collection?.id &&
          item.name.trim().toLowerCase() === name.trim().toLowerCase())
        if (!name.trim() || duplicate) {
          setError(duplicate ? 'You already have a collection with this name. Choose another name.' : 'Enter a collection name.')
          event.currentTarget.querySelector('input')?.focus()
          return
        }
        onSave(name.trim(), description.trim())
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
  return collection ? <CollectionDetails key={collection.id} collection={collection} /> : <NotFoundScreen resource="collection" />
}

function CollectionDetails({ collection }: { collection: Collection }) {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const [dialog, setDialog] = useState<'edit' | 'delete'>()
  const [selectionError, setSelectionError] = useState(false)
  const selectionId = useId()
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
    if (!add || available.length === 1) document.getElementById(selectionId + '-status')?.focus()
    setAnnouncement(add ? `${book.title} added.` : `${book.title} removed.`)
    setSelection('')
  }

  return (
    <div className={styles.screen}>
      <Link to={own ? '/library?tab=collections' : `/profile/${collection.ownerId}?tab=collections`}>{own ? 'My collections' : `Collections by ${owner?.username ?? 'this reader'}`}</Link>
      <header className={styles.stack}><h1>{collection.name}</h1>{collection.description && <p className={styles.muted}>{collection.description}</p>}</header>
      {own && <div className={styles.actions}>
        <Button variant="outline" onClick={() => setDialog('edit')}>Edit collection</Button>
        <Button variant="danger" onClick={() => setDialog('delete')}>Delete collection</Button>
        {dialog === 'edit' && <CollectionForm open collection={collection} onClose={() => setDialog(undefined)}
          onSave={(name, description) => {
            update((current) => ({ ...current, collections: current.collections.map((item) =>
              item.id === collection.id ? { ...item, name, description } : item) }))
            setDialog(undefined)
            setAnnouncement('Collection saved.')
          }} />}
        <Modal title="Delete collection?" open={dialog === 'delete'} onClose={() => setDialog(undefined)}
          footer={<>
            <Button variant="outline" onClick={() => setDialog(undefined)}>Cancel</Button>
            <Button variant="danger" onClick={() => {
              update((current) => ({ ...current, collections: current.collections.filter((item) => item.id !== collection.id) }))
              navigate('/library?tab=collections', { replace: true })
            }}>Delete collection</Button>
          </>}>
          <p>Delete &ldquo;{collection.name}&rdquo;? Your reading lists and other collections will stay intact.</p>
        </Modal>
      </div>}
      {own && (available.length ? (
        <form className={styles.actions} noValidate onSubmit={(event) => {
          event.preventDefault()
          if (!selection) {
            setSelectionError(true)
            event.currentTarget.querySelector('select')?.focus()
            return
          }
          changeBook(selection, true)
        }}>
          <label className={styles.stack}>Choose a book (required)
            <select value={selection} required aria-invalid={selectionError || undefined}
              aria-describedby={selectionError ? selectionId : undefined}
              onChange={(event) => { setSelection(event.currentTarget.value); setSelectionError(false) }}>
              <option value="">Select a book</option>
              {available.map((book) => <option key={book.id} value={book.id}>{book.title}</option>)}
            </select>
          </label>
          <Button type="submit" leadingIcon={Plus}>Add book</Button>
          {selectionError && <small id={selectionId} role="alert">Error: Select a book to add to this collection.</small>}
        </form>
      ) : <p className={styles.muted}>Every book in the catalog is in this collection.</p>)}
      <p id={selectionId + '-status'} tabIndex={-1} className={announcement ? undefined : 'sr-only'} role="status">{announcement}</p>
      <h2 className="sr-only">Books in this collection</h2>
      {!included.length ? <EmptyState title="This collection is empty" description={own ? 'Choose a book above to start filling this collection.' : 'Books will appear when the owner adds them.'} icon={Bookmark} />
        : own ? <div className={styles.bookGrid}>{included.map((book) => (
          <div className={styles.stack} key={book.id}>
            <BookCard {...book} rating={averageRating(state.reviews, book.id)} href={`/books/${book.id}`} readingStatus={state.statuses[book.id]} />
            <Button variant="outline" aria-label={`Remove book from collection: ${book.title}`} onClick={() => changeBook(book.id, false)}>Remove book</Button>
          </div>
        ))}</div> : <BookGrid items={included} showStatus={false} />}
    </div>
  )
}
