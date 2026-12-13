import { DestinationLink } from '../shared/DestinationLink'
import { Cover } from '../shared/Cover'
import { ReadingStatus, type Status } from '../ReadingStatus/ReadingStatus'
import { StarRating } from '../StarRating/StarRating'
import styles from './BookCard.module.css'

export interface BookCardProps {
  title: string
  author: string
  href: string
  coverSrc?: string
  rating: number
  readingStatus?: Status
}

export function BookCard({ title, author, href, coverSrc, rating, readingStatus }: BookCardProps) {
  return (
    <article className={styles.root}>
      <DestinationLink href={href} className={styles.link} aria-label={title}>
        <Cover src={coverSrc} />
        <h3 className={`type-book-title ${styles.title}`}>{title}</h3>
      </DestinationLink>
      <p className={styles.author}>{author}</p>
      <StarRating value={rating} label="Average rating" />
      {readingStatus && <div><ReadingStatus value={readingStatus} /></div>}
    </article>
  )
}
