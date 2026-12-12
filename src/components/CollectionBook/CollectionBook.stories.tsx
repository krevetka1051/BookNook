import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionBook } from './CollectionBook'
import sevenDials from '../story-assets/seven-dials-mystery.png'
import orientExpress from '../story-assets/murder-on-the-orient-express.png'
import deathOnTheNile from '../story-assets/death-on-the-nile.png'

const meta = {
  title: 'UI/Collection Book',
  component: CollectionBook,
  parameters: { layout: 'centered' },
  args: { name: 'Classic mysteries', href: '#collection', bookCount: 3, covers: [sevenDials, orientExpress, deathOnTheNile], description: 'A shelf for favorite detective novels.' },
} satisfies Meta<typeof CollectionBook>

export default meta
type Story = StoryObj<typeof meta>

export const WithBooks: Story = {}
export const Empty: Story = { args: { name: 'Winter reading', bookCount: 0, covers: [], description: undefined } }
