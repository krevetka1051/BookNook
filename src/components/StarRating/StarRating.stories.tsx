import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { StarRating, type StarRatingProps } from './StarRating'


const meta = {
  title: 'UI/StarRating',
  component: StarRating,
  parameters: { layout: 'centered' },
  args: { value: 0, label: 'Your rating', onValueChange: fn() },
  render: function RatingStory(args) {
    const [{ value }, updateArgs] = useArgs<StarRatingProps>()
    return <StarRating {...args} value={value} onValueChange={(next) => { updateArgs({ value: next }); args.onValueChange?.(next) }} />
  },
  argTypes: { disabled: { control: false }, value: { control: { type: 'number', min: 0, max: 5, step: 0.1 } } },
} satisfies Meta<typeof StarRating>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}
export const Selected: Story = { args: { value: 4 } }
export const HoverPreview: Story = { play: async ({ canvas, userEvent }) => { await userEvent.hover(canvas.getByRole('radio', { name: '3 stars' })) } }
export const ReadOnly: Story = { args: { value: 4.6, label: 'Average rating' }, render: ({ onValueChange: _onValueChange, ...args }) => <StarRating {...args} /> }
