import { avatarIcons } from './avatarIcons'
import { useState, type FormEvent } from 'react'
import { BookHeart, Search } from 'lucide-react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { Button } from '../components/Button/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Icon } from '../components/Icon/Icon'
import { Input } from '../components/Input/Input'
import { Navigation } from '../components/Navigation/Navigation'
import { usePrototype } from './usePrototype'
import styles from './app.module.css'

export function AuthScreen({ register = false }: { register?: boolean }) {
  const { state, update } = usePrototype()
  const [fields, setFields] = useState({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState<Partial<typeof fields>>({})
  const navigate = useNavigate()

  function change(field: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Partial<typeof fields> = {}
    if (register && !fields.username.trim()) next.username = 'Enter a name for your profile.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = 'Enter a valid email address.'
    if (fields.password.length < 6) next.password = 'Use at least 6 characters.'
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      const input = event.currentTarget.elements.namedItem(first)
      if (input instanceof HTMLElement) input.focus()
      return
    }
    update((current) => ({
      ...current,
      signedIn: true,
      me: register ? { ...current.me, username: fields.username.trim() } : current.me,
    }))
    navigate('/explore', { replace: true })
  }

  if (state.signedIn) return <Navigate to="/explore" replace />

  const brand = <div className={`type-logo ${styles.brand}`}><Icon icon={BookHeart} size="large" />BookNook</div>

  return (
    <main className={styles.auth}>
      {!register && brand}
      <div className={styles.authPanel}>
        {register ? (
          <>
            {brand}
            <h1>Create your account</h1>
            <p className={styles.muted}>Find your next read, keep a library, and share what you think.</p>
          </>
        ) : (
          <h1 className={styles.loginTitle}>Welcome Back</h1>
        )}
        <form className={styles.stack} onSubmit={submit} noValidate>
          {register && <Input label="Username" name="username" autoComplete="nickname" required maxLength={60} value={fields.username} error={errors.username}
            onChange={(event) => change('username', event.currentTarget.value)} />}
          <Input label="Email" name="email" type="email" autoComplete="email" required value={fields.email} error={errors.email}
            onChange={(event) => change('email', event.currentTarget.value)} />
          <Input label="Password" name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={6} required
            helperText="Demo only. Use a fictional password (6+ characters)." value={fields.password} error={errors.password}
            onChange={(event) => change('password', event.currentTarget.value)} />
          <Button type="submit">{register ? 'Create account' : 'Sign in'}</Button>
        </form>
        <p>{register ? 'Already registered?' : 'New to BookNook?'}{' '}
          <Link to={register ? '/login' : '/register'}>{register ? 'Sign in' : 'Create an account'}</Link>
        </p>
      </div>
    </main>
  )
}

const links = {
  home: '/explore', search: '/explore', books: '/explore', library: '/library',
  profile: '/profile', reviews: '/profile?tab=reviews', settings: '/profile?edit=1',
}

export function AppLayout() {
  const { state, update } = usePrototype()
  const { pathname } = useLocation()
  if (!state.signedIn) return <Navigate to="/login" replace />
  const active = pathname.startsWith('/library') ? 'library' : pathname.startsWith('/profile') ? 'profile' : 'search'

  return <>
    <a href="#main-content" className={styles.skip}>Skip to content</a>
    <Navigation avatarIcon={avatarIcons[state.me.avatar]} active={active} links={links} username={state.me.username} onSignOut={() => update((current) => ({ ...current, signedIn: false }))} />
    <main id="main-content" tabIndex={-1} className={styles.page}><Outlet /></main>
  </>
}

export function NotFoundScreen() {
  const navigate = useNavigate()
  return <EmptyState title="Page not found" description="This BookNook page is unavailable." icon={Search}
    action={{ label: 'Explore books', onClick: () => navigate('/explore') }} />
}
