import { Pencil, UserCheck, UserPlus, type LucideIcon } from 'lucide-react'
import { Avatar } from '../Avatar/Avatar'
import { Button } from '../Button/Button'
import styles from './ProfileHeader.module.css'

export interface ProfileHeaderProps {
  username: string
  avatarSrc?: string
  avatarIcon?: LucideIcon
  bio?: string
  booksRead: number
  reviews: number
  followers: number
  following: number
  action: { kind: 'edit'; onEdit: () => void } | { kind: 'follow'; followed: boolean; onFollowChange: (followed: boolean) => void }
}

export function ProfileHeader({ username, avatarSrc, avatarIcon, bio, booksRead, reviews, followers, following, action }: ProfileHeaderProps) {
  const stats = [
    ['Books read', booksRead], ['Reviews', reviews], ['Followers', followers], ['Following', following],
  ] as const
  return (
    <header className={styles.root}>
      <div className={styles.head}>
        <Avatar name={username} src={avatarSrc} icon={avatarIcon} size="large" decorative />
        <div className={styles.name}><h2>{username}</h2>{bio && <p>{bio}</p>}</div>
        {action.kind === 'edit' ? <Button variant="outline" leadingIcon={Pencil} onClick={action.onEdit}>Edit profile</Button> : (
          <Button variant={action.followed ? 'outline' : 'primary'} leadingIcon={action.followed ? UserCheck : UserPlus}
            aria-pressed={action.followed} aria-label={`${action.followed ? 'Following' : 'Follow'} ${username}`}
            onClick={() => action.onFollowChange(!action.followed)}>{action.followed ? 'Following' : 'Follow'}</Button>
        )}
      </div>
      <dl className={styles.stats}>
        {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </header>
  )
}
