import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'
import { LockKeyhole, Mail } from 'lucide-react'

const meta = {
  title: 'UI/Input',
  component: Input,
  parameters: { layout: 'centered' },
  args: { label: 'Collection name', placeholder: 'Try “Weekend reads”' },
  argTypes: { type: { control: 'select', options: ['text', 'email', 'password'] }, leadingIcon: { control: false }, trailingIcon: { control: false } },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Filled: Story = { args: { defaultValue: 'Weekend reads' } }
export const Email: Story = { args: { type: 'email', label: 'Email address', placeholder: 'reader@example.com', leadingIcon: Mail } }
export const Password: Story = { args: { type: 'password', label: 'Password', placeholder: 'Enter your password', trailingIcon: LockKeyhole } }
export const HelperText: Story = { args: { helperText: 'Choose a name that describes this shelf.' } }
export const Error: Story = { args: { error: 'Enter a collection name.' } }
export const Focus: Story = { play: ({ canvas }) => { canvas.getByRole('textbox').focus() } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Weekend reads' } }
