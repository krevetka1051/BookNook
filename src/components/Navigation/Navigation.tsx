import { useRef } from 'react'
import { BookHeart, ChevronDown, Search, Sun, type LucideIcon } from 'lucide-react'
import { Button } from '../Button/Button'
import { DestinationLink } from '../shared/DestinationLink'
import { Icon } from '../Icon/Icon'
import styles from './Navigation.module.css'

const profileItems = [
  { id: 'profile', label: 'View profile' },
  { id: 'reviews', label: 'My reviews' },
  { id: 'settings', label: 'Edit profile' },
] as const

type ProfileDestination = typeof profileItems[number]['id']
type Destination = ProfileDestination | 'library' | 'books' | 'search'

export interface NavigationProps {
  active?: Destination
  avatarIcon?: LucideIcon
  username: string
  onSignOut?: () => void
  links: Record<Destination | 'home', string>
}

export function Navigation({ active, links, username, avatarIcon = Sun, onSignOut }: NavigationProps) {
  const profile = useRef<HTMLDetailsElement>(null)
  const profileTrigger = useRef<HTMLElement>(null)
  const profileActive = profileItems.some((item) => item.id === active)

  return (
    <nav aria-label="Main navigation" className={styles.root}>
      <div className={styles.bar}>
        <DestinationLink className={`type-logo ${styles.wordmark}`} href={links.home}>
          <Icon icon={BookHeart} size="large" />
          BookNook
        </DestinationLink>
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
                <Icon icon={avatarIcon} size="small" />
                <span>{username}</span>
                <Icon icon={ChevronDown} size="small" />
              </summary>
              <ul className={styles.dropdown} aria-label="Profile links">
                {profileItems.map(({ id, label }) => (
                  <li key={id}>
                    <DestinationLink className={styles.item} href={links[id]} aria-current={active === id ? 'page' : undefined}
                      onClick={() => { if (profile.current) profile.current.open = false }}>{label}</DestinationLink>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li><DestinationLink className={styles.item} href={links.library} aria-current={active === 'library' ? 'page' : undefined}>My library</DestinationLink></li>
          {!onSignOut && <li><DestinationLink className={styles.item} href={links.books} aria-current={active === 'books' ? 'page' : undefined}>Books</DestinationLink></li>}
          <li><DestinationLink className={`${styles.item} ${styles.search}`} href={links.search} aria-label={onSignOut ? undefined : 'Search books'} aria-current={active === 'search' ? 'page' : undefined}><Icon icon={Search} />{onSignOut && 'Explore'}</DestinationLink></li>
          {onSignOut && <li><Button variant="ghost" onClick={onSignOut}>Sign out</Button></li>}
        </ul>
      </div>
    </nav>
  )
}
