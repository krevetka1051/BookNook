import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { SearchInput, type SearchInputProps } from './SearchInput'


const meta = {
  title: 'UI/SearchInput',
  component: SearchInput,
  parameters: { layout: 'centered' },
  args: { value: '', onValueChange: fn(), label: 'Search books', placeholder: 'Title or author' },
  render: function SearchStory(args) {
    const [{ value }, updateArgs] = useArgs<SearchInputProps>()
    return <SearchInput {...args} value={value} onValueChange={(next) => { updateArgs({ value: next }); args.onValueChange(next) }} />
  },
} satisfies Meta<typeof SearchInput>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}
export const Filled: Story = { args: { value: 'The Seven Dials Mystery' } }
export const Focus: Story = { play: ({ canvas }) => { canvas.getByRole('searchbox').focus() } }
export const Disabled: Story = { args: { disabled: true, value: 'Agatha Christie' } }
