import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { ProfileHeader, type ProfileHeaderProps } from './ProfileHeader'
import { Sun } from 'lucide-react'
const followAction = { kind: 'follow', followed: false, onFollowChange: fn() } as const
const meta = {
  title: 'UI/ProfileHeader',
  component: ProfileHeader,
  parameters: { layout: 'centered' },
  args: { username: 'Vasya Vasylenko', avatarIcon: Sun, bio: 'Reading my way through the classics, one library visit at a time.', booksRead: 86, reviews: 24, followers: 128, following: 92, action: followAction },
  render: function ProfileStory(args) {
    const [{ action }, updateArgs] = useArgs<ProfileHeaderProps>()
    return <div style={{ maxInlineSize: '42rem' }}><ProfileHeader {...args} action={action.kind === 'edit' ? action : {
      ...action,
      onFollowChange: (followed) => { updateArgs({ action: { ...action, followed } }); action.onFollowChange(followed) },
    }} /></div>
  },
  argTypes: { avatarIcon: { control: false }, action: { control: false } },
} satisfies Meta<typeof ProfileHeader>

export default meta
type Story = StoryObj<typeof meta>

export const OwnProfile: Story = { args: { action: { kind: 'edit', onEdit: fn() } } }
export const OtherReader: Story = {}
export const Following: Story = { args: { action: { ...followAction, followed: true } } }
