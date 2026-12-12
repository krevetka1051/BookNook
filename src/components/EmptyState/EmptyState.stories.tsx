import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { EmptyState } from './EmptyState'
import { Bookmark, BookOpen, MessageCircle, Search } from 'lucide-react'

const meta = {
  title: 'UI/EmptyState',
  component: EmptyState,
  parameters: { layout: 'centered' },
  args: { title: 'Your library is empty', description: 'Add a book to start your reading list.', icon: BookOpen, action: { label: 'Explore books', onClick: fn() } },
  argTypes: { icon: { control: false }, action: { control: false } },
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const EmptyLibrary: Story = {}
export const NoSearchResults: Story = { args: { title: 'No books found', description: 'Try a different title or search by author.', icon: Search, action: undefined } }
export const NoReviews: Story = { args: { title: 'No reviews yet', description: 'Share what you thought of this book.', icon: MessageCircle, action: { label: 'Write a review', onClick: fn() } } }
export const EmptyCollection: Story = { args: { title: 'This collection is empty', description: 'Choose a book to add to this collection.', icon: Bookmark, action: { label: 'Find a book', onClick: fn() } } }
