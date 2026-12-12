import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './Textarea'


const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  args: { label: 'Your review', placeholder: 'What stayed with you after the last page?', rows: 4 },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Filled: Story = { args: { defaultValue: 'The Seven Dials Mystery kept me guessing until the final reveal.' } }
export const Counter: Story = { args: { counter: true, maxLength: 280, helperText: 'Share one thing you enjoyed.' } }
export const Error: Story = { args: { error: 'Write a few words about this book.' } }
export const Focus: Story = { play: ({ canvas }) => { canvas.getByRole('textbox').focus() } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'This review is archived.' } }
