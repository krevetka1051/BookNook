import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { ArrowRight, Bookmark } from 'lucide-react'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: { layout: 'centered' },
  args: { children: 'Add to library' },
  argTypes: { variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'danger'] }, size: { control: 'select', options: ['small', 'medium', 'large'] }, children: { control: 'text' }, leadingIcon: { control: false }, trailingIcon: { control: false } },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Edit collection' } }
export const Outline: Story = { args: { variant: 'outline', children: 'Save for later' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Cancel' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Delete review' } }
export const Small: Story = { args: { size: 'small' } }
export const Large: Story = { args: { size: 'large' } }
export const WithIcons: Story = { args: { leadingIcon: Bookmark, trailingIcon: ArrowRight } }
export const Hover: Story = { render: (args) => <Button {...args} data-preview-state="hover" /> }
export const Active: Story = { render: (args) => <Button {...args} data-preview-state="active" /> }
export const Focus: Story = { render: (args) => <Button {...args} data-preview-state="focus" /> }
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { loading: true, children: 'Saving to library' } }
