import type { Meta, StoryObj } from '@storybook/react-vite'
import { BookCard } from './BookCard'
import sevenDials from '../story-assets/seven-dials-mystery.png'

const meta = {
  title: 'UI/BookCard',
  component: BookCard,
  parameters: { layout: 'centered' },
  args: { title: 'The Seven Dials Mystery', author: 'Agatha Christie', href: '#book', rating: 4.3, coverSrc: sevenDials },
  argTypes: { readingStatus: { control: 'select', options: ['read', 'reading', 'want'] } },
} satisfies Meta<typeof BookCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const MissingCover: Story = { args: { coverSrc: undefined } }
export const Read: Story = { args: { readingStatus: 'read' } }
export const CurrentlyReading: Story = { args: { readingStatus: 'reading' } }
export const WantToRead: Story = { args: { readingStatus: 'want' } }
export const Hover: Story = { render: (args) => <div data-book-card-preview="hover"><BookCard {...args} /></div> }
export const Focus: Story = { play: async ({ userEvent }) => { await userEvent.tab() } }
