import persuasion from './persuasion.svg'
import moonstone from './moonstone.svg'
import garden from './secret-garden.svg'
import sevenDials from '../components/story-assets/seven-dials-mystery.png'
import orientExpress from '../components/story-assets/murder-on-the-orient-express.png'
import nile from '../components/story-assets/death-on-the-nile.png'
import type { ReviewDraft } from '../components/ReviewForm/ReviewForm'
import type { Status } from '../components/ReadingStatus/ReadingStatus'

export const books = [
  { id: 'seven-dials', title: 'The Seven Dials Mystery', author: 'Agatha Christie', coverSrc: sevenDials, coverAlt: 'Plum cover with a gold clock above the title and a double border.', genres: ['Mystery', 'Classics'], description: 'A country-house prank ends in a death, and Lady Eileen “Bundle” Brent follows a trail of clues to the mysterious Seven Dials.' },
  { id: 'orient-express', title: 'Murder on the Orient Express', author: 'Agatha Christie', coverSrc: orientExpress, coverAlt: 'Deep green cover with gold lettering between two fine horizontal rules.', genres: ['Mystery', 'Crime'], description: 'When snow stops the Orient Express, Hercule Poirot must find a killer among the passengers before the train can move again.' },
  { id: 'death-on-the-nile', title: 'Death on the Nile', author: 'Agatha Christie', coverSrc: nile, coverAlt: 'Chestnut cover with a double gold border and centered gold lettering.', genres: ['Mystery', 'Detective fiction'], description: 'A journey down the Nile turns deadly. Poirot investigates the passengers and the secrets they brought aboard.' },
  { id: 'persuasion', title: 'Persuasion', author: 'Jane Austen', coverSrc: persuasion, coverAlt: 'Slate blue cover with a gold rosette below the title.', genres: ['Classics', 'Romance'], description: 'Eight years after breaking off her engagement, Anne Elliot meets Captain Wentworth again in a very different social circle.' },
  { id: 'moonstone', title: 'The Moonstone', author: 'Wilkie Collins', coverSrc: moonstone, coverAlt: 'Dark plum cover with a gold rosette below the title.', genres: ['Mystery', 'Classics'], description: 'A diamond vanishes on a birthday night. Witnesses take turns telling the story, each with a different piece of the puzzle.' },
  { id: 'secret-garden', title: 'The Secret Garden', author: 'Frances Hodgson Burnett', coverSrc: garden, coverAlt: 'Forest green cover with a gold rosette below the title.', genres: ['Classics', 'Adventure'], description: 'A robin leads Mary Lennox to a locked garden on the Yorkshire moors, where she finds an unlikely friendship.' },
]
export type Book = typeof books[number]
export function searchBooks(query: string) {
  const term = query.trim().toLocaleLowerCase()
  return books.filter((book) => (book.title + ' ' + book.author).toLocaleLowerCase().includes(term))
}

export const getBook = (id: string | undefined) => books.find((book) => book.id === id)

export const avatarOptions = ['Sun', 'Moon', 'Stars'] as const
export type AvatarChoice = typeof avatarOptions[number]

export interface Reader {
  id: string
  username: string
  bio: string
  avatar: AvatarChoice
  followers: number
  following: number
  read: string[]
}

export interface Review extends ReviewDraft {
  id: string
  bookId: string
  readerId: string
  date: string
}

export interface Collection {
  id: string
  ownerId: string
  name: string
  description: string
  bookIds: string[]
}

export const readers: Reader[] = [
  { id: 'nora', username: 'Nora Bennett', bio: 'I collect mysteries with inventive endings and return to Christie every winter.', avatar: 'Moon', followers: 42, following: 18, read: ['seven-dials', 'orient-express', 'moonstone'] },
  { id: 'eli', username: 'Eli Morgan', bio: 'Always looking for a good train mystery and a quiet place to read.', avatar: 'Stars', followers: 27, following: 31, read: ['orient-express', 'death-on-the-nile'] },
  { id: 'jun', username: 'Jun Park', bio: 'Book club reader and a fan of mysteries set far from home.', avatar: 'Sun', followers: 16, following: 24, read: ['death-on-the-nile', 'secret-garden', 'persuasion'] },
]

export interface PrototypeState {
  signedIn: boolean
  me: Reader
  reviews: Review[]
  statuses: Record<string, Status>
  collections: Collection[]
  followed: string[]
  liked: string[]
}

export const initialState: PrototypeState = {
  signedIn: false,
  me: { id: 'me', username: 'Vasya Vasylenko', bio: 'Reading my way through the classics, one library visit at a time.', avatar: 'Sun', followers: 3, following: 2, read: [] },
  reviews: [
    { id: 'review-1', readerId: 'nora', bookId: 'seven-dials', date: '2026-01-12', text: 'Bundle makes this a lively mystery. I wanted to turn back and check every clue after the last chapter.', rating: 4 },
    { id: 'review-2', readerId: 'eli', bookId: 'orient-express', date: '2026-01-17', text: 'The train setting makes every interview feel important. The ending gave our book club plenty to discuss.', rating: 5 },
    { id: 'review-3', readerId: 'jun', bookId: 'death-on-the-nile', date: '2026-02-03', text: 'I loved how the setting kept the suspects together while Poirot pieced together their stories.', rating: 4 },
  ],
  statuses: { 'seven-dials': 'reading', 'orient-express': 'read', 'death-on-the-nile': 'want' },
  collections: [
    { id: 'jun-classics', ownerId: 'jun', name: 'Second chances', description: 'Two stories about starting again.', bookIds: ['persuasion', 'secret-garden'] },
    { id: 'classic-mysteries', ownerId: 'me', name: 'Classic mysteries', description: 'A shelf for favorite detective novels.', bookIds: ['seven-dials', 'orient-express', 'death-on-the-nile'] },
    { id: 'nora-detective-fiction', ownerId: 'nora', name: 'Detective fiction for winter', description: 'Two favorites for long evenings.', bookIds: ['seven-dials', 'orient-express'] },
    { id: 'eli-travel-mysteries', ownerId: 'eli', name: 'Mysteries in transit', description: 'Cases set far from home.', bookIds: ['orient-express', 'death-on-the-nile'] },
  ],
  followed: [],
  liked: [],
}

export function averageRating(reviews: Review[], bookId: string) {
  const rated = reviews.filter((review) => review.bookId === bookId && review.rating >= 1 && review.rating <= 5)
  return rated.length ? rated.reduce((total, review) => total + review.rating, 0) / rated.length : 0
}
