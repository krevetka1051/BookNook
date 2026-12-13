import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Navigation } from './Navigation'

const meta = {
  title: 'UI/Navigation',
  component: Navigation,
  parameters: { layout: 'fullscreen' },
  args: {
    active: 'books',
    username: 'Vasya Vasylenko',
    links: { home: '#home', profile: '#profile', reviews: '#reviews', settings: '#settings', library: '#library', books: '#books', search: '#search' },
  },
  argTypes: { active: { control: 'select', options: ['profile', 'reviews', 'settings', 'library', 'books', 'search'] } },
} satisfies Meta<typeof Navigation>

export default meta
type Story = StoryObj<typeof meta>

export const Books: Story = {}
export const MyLibrary: Story = { args: { active: 'library' } }
export const Profile: Story = { args: { active: 'profile' } }
export const Search: Story = { args: { active: 'search' } }
export const Mobile: Story = { render: (args) => <div style={{ maxInlineSize: '22rem' }}><Navigation {...args} /></div> }

export const SignedIn: Story = { args: { onSignOut: fn(), active: 'search' } }
