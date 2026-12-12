import { useRef } from 'react'
import { BookHeart, ChevronDown, Search, Sun } from 'lucide-react'
import { Icon } from '../Icon/Icon'
import styles from './Navigation.module.css'

const profileItems = [
  { id: 'profile', label: 'View profile' },
  { id: 'reviews', label: 'My reviews' },
  { id: 'settings', label: 'Settings' },
] as const

type ProfileDestination = typeof profileItems[number]['id']
type Destination = ProfileDestination | 'library' | 'books' | 'search'

export interface NavigationProps {
  active?: Destination
  username: string
  links: Record<Destination | 'home', string>
}

export function Navigation({ active, links, username }: NavigationProps) {
  const profile = useRef<HTMLDetailsElement>(null)
  const profileTrigger = useRef<HTMLElement>(null)
  const profileActive = profileItems.some((item) => item.id === active)

  return (
    <nav aria-label="Main navigation" className={styles.root}>
      <div className={styles.bar}>
        <a className={`type-logo ${styles.wordmark}`} href={links.home}>
          <Icon icon={BookHeart} size="large" />
          BookNook
        </a>
        <ul className={styles.links}>
          <li>
            <details ref={profile} className={styles.profile}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
              }}
              onKeyDown={(event) => {
                if (event.key !== 'Escape' || !event.currentTarget.open) return
                event.preventDefault()
                event.currentTarget.open = false
                profileTrigger.current?.focus()
              }}>
              <summary ref={profileTrigger} className={styles.item} data-active={profileActive}>
                <Icon icon={Sun} size="small" />
                <span>{username}</span>
                <Icon icon={ChevronDown} size="small" />
              </summary>
              <ul className={styles.dropdown} aria-label="Profile links">
                {profileItems.map(({ id, label }) => (
                  <li key={id}>
                    <a className={styles.item} href={links[id]} aria-current={active === id ? 'page' : undefined}
                      onClick={() => { if (profile.current) profile.current.open = false }}>{label}</a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li><a className={styles.item} href={links.library} aria-current={active === 'library' ? 'page' : undefined}>My library</a></li>
          <li><a className={styles.item} href={links.books} aria-current={active === 'books' ? 'page' : undefined}>Books</a></li>
          <li><a className={`${styles.item} ${styles.search}`} href={links.search} aria-label="Search books" aria-current={active === 'search' ? 'page' : undefined}><Icon icon={Search} /></a></li>
        </ul>
      </div>
    </nav>
  )
}
