import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusMessage } from './StatusMessage'


const meta = {
  title: 'UI/StatusMessage',
  component: StatusMessage,
  parameters: { layout: 'centered' },
  args: { variant: 'success', children: 'Your review was published.' },
  argTypes: { children: { control: 'text' }, variant: { control: 'select', options: ['success', 'warning', 'error', 'info'] } },
} satisfies Meta<typeof StatusMessage>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {}
export const Warning: Story = { args: { variant: 'warning', children: 'Your review has unsaved changes.' } }
export const Error: Story = { args: { variant: 'error', children: 'We could not sign you in. Check your email and password.' } }
export const Info: Story = { args: { variant: 'info', children: 'Private collections are visible only to you.' } }
