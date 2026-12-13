import { Heart, MessageCircle, Pencil, Trash2, type LucideIcon } from 'lucide-react'
import { DestinationLink } from '../shared/DestinationLink'
import { Avatar } from '../Avatar/Avatar'
import { Button } from '../Button/Button'
import { StarRating } from '../StarRating/StarRating'
import styles from './ReviewCard.module.css'

export interface ReviewCardProps {
  username: string
  avatarSrc?: string
  avatarIcon?: LucideIcon
  authorHref?: string
  bookHref?: string
  date: string
  dateLabel: string
  bookTitle: string
  rating: number
  text: string
  liked: boolean
  onLikedChange: (liked: boolean) => void
  onComment?: () => void
  ownReview?: { onEdit: () => void; onDelete: () => void }
}

export function ReviewCard({ username, avatarSrc, avatarIcon, authorHref, bookHref, date, dateLabel, bookTitle, rating, text, liked, onLikedChange, onComment, ownReview }: ReviewCardProps) {
  const author = <>
    <Avatar name={username} src={avatarSrc} icon={avatarIcon} decorative />
    <span><strong>{username}</strong><br /><time dateTime={date}>{dateLabel}</time></span>
  </>

  return (
    <article className={styles.root}>
      <header className={styles.reader}>
        {authorHref ? <DestinationLink href={authorHref} className={styles.author} aria-label={username}>{author}</DestinationLink> : <span className={styles.author}>{author}</span>}
      </header>
      <h3 className="type-book-title">{bookHref ? <DestinationLink className={styles.book} href={bookHref}>{bookTitle}</DestinationLink> : bookTitle}</h3>
      <StarRating value={rating} label="Review rating" />
      <p className={styles.text}>{text}</p>
      <footer className={styles.actions}>
        <Button size="small" variant="ghost" leadingIcon={Heart} aria-pressed={liked} onClick={() => onLikedChange(!liked)}>Like</Button>
        {onComment && <Button size="small" variant="ghost" leadingIcon={MessageCircle} onClick={onComment}>Comment</Button>}
        {ownReview && <>
          <Button size="small" variant="ghost" leadingIcon={Pencil} onClick={ownReview.onEdit}>Edit</Button>
          <Button className={styles.deleteAction} size="small" variant="danger" leadingIcon={Trash2} onClick={ownReview.onDelete}>Delete</Button>
        </>}
      </footer>
    </article>
  )
}
