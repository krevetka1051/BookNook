import type { Meta, StoryObj } from '@storybook/react-vite'
import { Foundation } from './Foundation'
import { variable } from './sampleStyle'

const meta = { title: 'Foundations/Border Radius' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const examples = [
  ['--radius-sm', '4 px', 'Small details'],
  ['--radius-md', '12 px', 'buttons'],
  ['--radius-lg', '16 px', 'Book cards'],
  ['--radius-xl', '20 px', 'Larger surfaces and dialogs'],
] as const

export const Samples: Story = {
  name: 'Border Radius',
  render: () => (
    <Foundation title="Border Radius" intro="Moderate corners for controls and surfaces, with a full radius for pills.">
      <div className="foundation-grid">
        {examples.map(([token, label, description]) => (
          <article className="foundation-card" key={token}>
            <p><strong>{label}</strong> · <code>{token}</code></p>
            
            <div className="foundation-specimen" style={{ borderRadius: variable(token) }} aria-hidden="true" />
            
            <p>{description}</p>
          </article>
        ))}
      </div>
    </Foundation>
  ),
}

