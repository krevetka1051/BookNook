import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Sun } from 'lucide-react'
import { ReviewCard, type ReviewCardProps } from './ReviewCard'

const meta = {
  title: 'UI/ReviewCard',
  component: ReviewCard,
  parameters: { layout: 'centered' },
  args: {
    username: 'Vasya Vasylenko', avatarIcon: Sun, date: '2026-01-12', dateLabel: 'January 12, 2026',
    bookTitle: 'The Seven Dials Mystery', rating: 4, text: 'The Seven Dials Mystery kept me guessing until the final reveal. I especially loved how the changing seasons mirrored Mary’s growing trust in the people around her.',
    liked: false, onLikedChange: fn(), onComment: fn(),
  },
  render: function ReviewStory(args) {
    const [{ liked }, updateArgs] = useArgs<ReviewCardProps>()
    return <div style={{ maxInlineSize: '38rem' }}><ReviewCard {...args} liked={liked} onLikedChange={(next) => { updateArgs({ liked: next }); args.onLikedChange(next) }} /></div>
  },
  argTypes: { ownReview: { control: false }, avatarIcon: { control: false } },
} satisfies Meta<typeof ReviewCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Liked: Story = { args: { liked: true } }
export const OwnReview: Story = { args: { ownReview: { onEdit: fn(), onDelete: fn() } } }
