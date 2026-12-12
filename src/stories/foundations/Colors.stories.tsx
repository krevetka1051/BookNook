import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorGrid, Foundation } from './Foundation'

const meta = { title: 'Foundations/Colors' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const primitives = [
  '--color-plum-950',
  '--color-plum-850',
  '--color-plum-750',
  '--color-plum-650',
  '--color-plum-450',
  '--color-plum-250',
  '--color-plum-50',
  '--color-lavender-200',
  '--color-lavender-300',
  '--color-lavender-400',
  '--color-green',
  '--color-yellow',
  '--color-red',
  '--color-blue',
] as const
const interfaceColors = [
  '--color-background',
  '--color-surface',
  '--color-surface-raised',
  '--color-text',
  '--color-text-muted',
  '--color-border',
  '--color-border-interactive',
  '--color-primary',
  '--color-primary-hover',
  '--color-primary-active',
  '--color-on-primary',
  '--color-secondary',
  '--color-focus-color',
  '--color-disabled-background',
  '--color-disabled-text',
  '--color-success',
  '--color-warning',
  '--color-error',
  '--color-info',
] as const

export const Semantic: Story = {
  render: () => (
    <Foundation title="Semantic colors">
      <ColorGrid samples={interfaceColors} />
    </Foundation>
  ),
}

export const Primitives: Story = {
  render: () => (
    <Foundation title="Color primitives" intro="The palette that supplies BookNook’s interface and status roles.">
      <ColorGrid samples={primitives} />
    </Foundation>
  ),
}
