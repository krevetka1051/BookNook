import { Heart, MessageCircle, Pencil, Trash2, type LucideIcon } from 'lucide-react'
import { Avatar } from '../Avatar/Avatar'
import { Button } from '../Button/Button'
import { StarRating } from '../StarRating/StarRating'
import styles from './ReviewCard.module.css'

export interface ReviewCardProps {
  username: string
  avatarSrc?: string
  avatarIcon?: LucideIcon
  date: string
  dateLabel: string
  bookTitle: string
  rating: number
  text: string
  liked: boolean
  onLikedChange: (liked: boolean) => void
  onComment: () => void
  ownReview?: { onEdit: () => void; onDelete: () => void }
}

export function ReviewCard({ username, avatarSrc, avatarIcon, date, dateLabel, bookTitle, rating, text, liked, onLikedChange, onComment, ownReview }: ReviewCardProps) {
  return (
    <article className={styles.root}>
      <header className={styles.reader}>
        <Avatar name={username} src={avatarSrc} icon={avatarIcon} decorative />
        <div><strong>{username}</strong><br /><time dateTime={date}>{dateLabel}</time></div>
      </header>
      <h3 className="type-book-title">{bookTitle}</h3>
      <StarRating value={rating} label="Review rating" />
      <p className={styles.text}>{text}</p>
      <footer className={styles.actions}>
        <Button size="small" variant="ghost" leadingIcon={Heart} aria-pressed={liked} onClick={() => onLikedChange(!liked)}>Like</Button>
        <Button size="small" variant="ghost" leadingIcon={MessageCircle} onClick={onComment}>Comment</Button>
        {ownReview && <>
          <Button size="small" variant="ghost" leadingIcon={Pencil} onClick={ownReview.onEdit}>Edit</Button>
          <Button className={styles.deleteAction} size="small" variant="danger" leadingIcon={Trash2} onClick={ownReview.onDelete}>Delete</Button>
        </>}
      </footer>
    </article>
  )
}
