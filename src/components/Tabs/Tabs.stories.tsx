import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Tabs, type TabsProps } from './Tabs'

const readingTabs = [
  { id: 'reading', label: 'Reading', content: 'Currently reading The Seven Dials Mystery.' },
  { id: 'read', label: 'Read', content: 'Finished The Seven Dials Mystery.' },
  { id: 'want', label: 'Want to read', content: 'Next up: The Seven Dials Mystery.' },
]
const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: { layout: 'centered' },
  args: { label: 'Reading lists', value: 'reading', tabs: readingTabs, onValueChange: fn() },
  render: function TabsStory(args) {
    const [{ value }, updateArgs] = useArgs<TabsProps>()
    return <Tabs {...args} value={value} onValueChange={(next) => { updateArgs({ value: next }); args.onValueChange(next) }} />
  },
  argTypes: { tabs: { control: false } },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const ReadingLists: Story = {}
export const ProfileSections: Story = { args: { label: 'Reader profile', value: 'reviews', tabs: [{ id: 'reviews', label: 'Reviews', content: 'Vasya has shared two reviews.' }, { id: 'collections', label: 'Collections', content: 'Browse Vasya’s weekend reads.' }] } }
export const DisabledTab: Story = { args: { tabs: [...readingTabs, { id: 'archive', label: 'Archive', disabled: true, content: null }] } }

export const Hover: Story = {
  decorators: [(Story) => <div data-tabs-preview="hover"><Story /></div>],
}

export const Focus: Story = {
  play: async ({ userEvent }) => { await userEvent.tab() },
}
