import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './Avatar'
import { Sun } from 'lucide-react'

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  args: { name: 'Vasya Vasylenko', icon: Sun, size: 'medium' },
  argTypes: { icon: { control: false }, size: { control: 'select', options: ['small', 'medium', 'large'] } },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const SunIcon: Story = {}
export const Initials: Story = { args: { icon: undefined } }
export const MissingImage: Story = { args: { name: '', icon: undefined } }
export const Small: Story = { args: { size: 'small' } }
export const Large: Story = { args: { size: 'large' } }
