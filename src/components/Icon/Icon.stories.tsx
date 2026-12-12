import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon } from './Icon'
import { BookOpen, Bookmark, Compass, Heart, Search, Star, Sun } from 'lucide-react'
const icons = [['Explore', Compass], ['Search', Search], ['Book', BookOpen], ['Bookmark', Bookmark], ['Rating', Star], ['Like', Heart], ['Reader', Sun]] as const
const meta = {
  title: 'UI/Icon',
  component: Icon,
  parameters: { layout: 'centered' },
  args: { icon: BookOpen, size: 'medium' },
  argTypes: { icon: { control: false }, size: { control: 'select', options: ['small', 'medium', 'large'] } },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const CommonIcons: Story = { render: ({ size }) => <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-16)', listStyle: 'none', padding: 0 }}>{icons.map(([label, icon]) => <li key={label}><Icon icon={icon} size={size} /><div>{label}</div></li>)}</ul> }
export const Small: Story = { args: { size: 'small' } }
export const Medium: Story = {}
export const Large: Story = { args: { size: 'large' } }
