import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Tag, type TagProps } from './Tag'
import { useState } from 'react'
function SelectableStory(args: TagProps) {
  const [{ selected }, updateArgs] = useArgs<TagProps>()
  return <Tag {...args} selected={selected} onSelectedChange={(next) => { updateArgs({ selected: next }); args.onSelectedChange?.(next) }} />
}

function RemovableStory(args: TagProps) {
  const [removed, setRemoved] = useState(false)
  return removed ? <p role="status">{args.label} removed</p> : <Tag {...args} onRemove={() => { setRemoved(true); args.onRemove?.() }} />
}
const meta = {
  title: 'UI/Tag',
  component: Tag,
  parameters: { layout: 'centered' },
  args: { label: 'Fantasy' },
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { label: 'Classics' } }
export const Selectable: Story = { args: { onSelectedChange: fn() }, render: SelectableStory }
export const Selected: Story = { args: { label: 'Mystery', selected: true, onSelectedChange: fn() }, render: SelectableStory }
export const Removable: Story = { args: { label: 'Romance', onRemove: fn() }, render: RemovableStory }
