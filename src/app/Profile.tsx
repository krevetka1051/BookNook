import { useId, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'
import buttons from '../components/Button/Button.module.css'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Input } from '../components/Input/Input'
import { Modal } from '../components/Modal/Modal'
import { SearchInput } from '../components/SearchInput/SearchInput'
import { ProfileHeader } from '../components/ProfileHeader/ProfileHeader'
import { Tabs } from '../components/Tabs/Tabs'
import { Textarea } from '../components/Textarea/Textarea'
import { NotFoundScreen } from './Access'
import { avatarIcons } from './avatarIcons'
import { BookGrid, CollectionGrid } from './Browse'
import { avatarOptions, books, readers, searchBooks, type AvatarChoice } from './data'
import { ReviewList } from './Reviews'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function ProfileScreen() {
  const { state, update } = usePrototype()
  const { userId } = useParams()
  const [params, setParams] = useSearchParams()
  const [saved, setSaved] = useState(false)
  const [query, setQuery] = useState('')
  const matches = searchBooks(query)
  const [choosing, setChoosing] = useState(false)
  const own = !userId || userId === state.me.id
  const reader = own ? state.me : readers.find((item) => item.id === userId)
  if (!reader) return <NotFoundScreen resource="reader" />
  const followed = state.followed.includes(reader.id)
  const reviews = state.reviews.filter((review) => review.readerId === reader.id)
  const collections = state.collections.filter((collection) => collection.ownerId === reader.id)
  const reading = books.filter((book) => own ? Boolean(state.statuses[book.id]) : reader.read.includes(book.id))

  function setEdit(open: boolean) {
    const next = new URLSearchParams(params)
    if (open) setSaved(false)
    if (open) next.set('edit', '1')
    else next.delete('edit')
    setParams(next, { replace: true })
  }

  return (
    <div className={styles.screen}>
      <h1>{own ? 'My profile' : 'Reader profile'}</h1>
      <ProfileHeader username={reader.username} avatarIcon={avatarIcons[reader.avatar]} bio={reader.bio}
        booksRead={own ? books.filter((book) => state.statuses[book.id] === 'read').length : reader.read.length}
        reviews={reviews.length} followers={reader.followers + Number(followed)}
        following={reader.following + (own ? state.followed.length : 0)}
        action={own ? { kind: 'edit', onEdit: () => setEdit(true) } : {
          kind: 'follow', followed,
          onFollowChange: (next) => update((current) => ({
            ...current, followed: next ? [...new Set([...current.followed, reader.id])] : current.followed.filter((id) => id !== reader.id),
          })),
        }} />
      {own && <div className={styles.actions}>
        <Link to="/library">My library</Link>
        <Link to="/library?tab=collections">Manage collections</Link>
      </div>}
      <p role="status" className={saved ? undefined : 'sr-only'}>{saved && 'Profile updated.'}</p>
      <Tabs label="Profile sections" value={params.get('tab') ?? 'reviews'} onValueChange={(tab) => {
        const next = new URLSearchParams(params)
        next.set('tab', tab)
        setParams(next)
      }} tabs={[
        { id: 'reviews', label: 'Reviews', content: <div className={styles.stack}>
          {own && <div><Button variant="outline" onClick={() => setChoosing(true)}>Choose a book to review</Button></div>}
          <ReviewList reviews={reviews} />
        </div> },
        { id: 'library', label: 'Library', content: reading.length ? <BookGrid items={reading} showStatus={own} />
          : <EmptyState title="No books on this shelf" description="Books will appear here as they are added." icon={BookOpen} /> },
        { id: 'collections', label: 'Collections', content: collections.length ? <CollectionGrid items={collections} />
          : <EmptyState title="No collections yet" description="Collections will appear here when they are created." icon={BookOpen} /> },
      ]} />
      {own && <Modal title="Choose a book to review" open={choosing} onClose={() => { setChoosing(false); setQuery('') }}>
        <div className={styles.stack}>
          <SearchInput label="Find a book" placeholder="Title or author" value={query} onValueChange={setQuery} />
          <p role="status" className={matches.length ? 'sr-only' : styles.muted}>
            {matches.length ? matches.length + ' books found' : 'No books found. Try another title or author.'}
          </p>
          {matches.map((book) => <Link key={book.id} className={buttons.link} to={`/books/${book.id}?review=1`}>{book.title}</Link>)}
        </div>
      </Modal>}

      {own && params.get('edit') === '1' && <EditProfile open onSave={() => setSaved(true)} onClose={() => setEdit(false)} />}
    </div>
  )
}

function EditProfile({ open, onSave, onClose }: { open: boolean; onSave: () => void; onClose: () => void }) {
  const { state, update } = usePrototype()
  const [username, setUsername] = useState(state.me.username)
  const [bio, setBio] = useState(state.me.bio)
  const [avatar, setAvatar] = useState(state.me.avatar)
  const [error, setError] = useState('')
  const id = useId()

  function close() {
    setUsername(state.me.username)
    setBio(state.me.bio)
    setAvatar(state.me.avatar)
    setError('')
    onClose()
  }

  return (
    <Modal title="Edit profile" open={open} onClose={close} footer={<Button type="submit" form={id}>Save profile</Button>}>
      <form className={styles.stack} id={id} noValidate onSubmit={(event) => {
        event.preventDefault()
        if (!username.trim()) { setError('Enter a name for your profile.'); event.currentTarget.querySelector('input')?.focus(); return }
        setUsername(username.trim())
        setBio(bio.trim())
        update((current) => ({ ...current, me: { ...current.me, username: username.trim(), bio: bio.trim(), avatar } }))
        onSave()
        onClose()
      }}>
        <Input label="Username" value={username} required maxLength={60} error={error} onChange={(event) => { setUsername(event.currentTarget.value); setError('') }} />
        <Textarea label="Biography" value={bio} maxLength={280} rows={3} onChange={(event) => setBio(event.currentTarget.value)} />
        <label className={styles.stack}>Avatar
          <select value={avatar} onChange={(event) => setAvatar(event.currentTarget.value as AvatarChoice)}>
            {avatarOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </form>
    </Modal>
  )
}
