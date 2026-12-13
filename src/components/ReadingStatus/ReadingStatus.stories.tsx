import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { ReadingStatus, type ReadingStatusProps } from './ReadingStatus'

function SelectStory(args: ReadingStatusProps) {
  const [{ value }, updateArgs] = useArgs<ReadingStatusProps>()
  return <ReadingStatus {...args} value={value} onValueChange={(next) => { updateArgs({ value: next }); args.onValueChange?.(next) }} />
}
const meta = {
  title: 'UI/ReadingStatus',
  component: ReadingStatus,
  parameters: { layout: 'centered' },
  args: { value: 'read' },
  argTypes: { value: { control: 'select', options: ['read', 'reading', 'want'] } },
} satisfies Meta<typeof ReadingStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Read: Story = {}
export const CurrentlyReading: Story = { args: { value: 'reading' } }
export const WantToRead: Story = { args: { value: 'want' } }
export const Selectable: Story = { args: { value: 'want', onValueChange: fn() }, render: SelectStory }
export const Disabled: Story = { args: { disabled: true, onValueChange: fn() }, render: SelectStory }
export const Unassigned: Story = { args: { value: null, onValueChange: fn() }, render: SelectStory }
