import { DestinationLink } from '../shared/DestinationLink'
import { Cover } from '../shared/Cover'
import styles from './CollectionBook.module.css'

export interface CollectionBookProps {
  name: string
  href: string
  bookCount: number
  covers?: readonly string[]
  description?: string
}

export function CollectionBook({ name, href, bookCount, covers = [], description }: CollectionBookProps) {
  return (
    <article className={styles.root}>
      <DestinationLink href={href} className={styles.link} aria-label={name}>
        {covers.length > 0 && bookCount > 0 && (
          <div className={styles.covers} aria-hidden="true">
            {covers.slice(0, 3).map((src, index) => <Cover key={`${index}-${src}`} src={src} />)}
          </div>
        )}
        <h3 className="type-book-title">{name}</h3>
      </DestinationLink>
      <p className={styles.count}>{bookCount === 0 ? 'No books yet' : `${bookCount} ${bookCount === 1 ? 'book' : 'books'}`}</p>
      {description && <p>{description}</p>}
    </article>
  )
}
