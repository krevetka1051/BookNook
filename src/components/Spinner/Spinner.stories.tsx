import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './Spinner'


const meta = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  args: { label: 'Loading your library', size: 'medium' },
  argTypes: { size: { control: 'select', options: ['small', 'medium', 'large'] } },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'small' } }
export const Medium: Story = {}
export const BookLoader: Story = { args: { size: 'large', label: 'Loading book covers' } }
