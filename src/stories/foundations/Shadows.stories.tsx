import type { Meta, StoryObj } from '@storybook/react-vite'
import { Foundation } from './Foundation'
import { variable } from './sampleStyle'

const meta = { title: 'Foundations/Shadows' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const examples = [
  ['--shadow-sm', 'Small'],
  ['--shadow-md', 'Medium'],
  ['--shadow-lg', 'Large'],
] as const

export const Samples: Story = {
  name: 'Shadows',
  render: () => (
    <Foundation title="Shadows" intro="">
      <div className="foundation-grid">
        {examples.map(([token, label]) => (
          <article className="foundation-card" key={token}>
            <p><strong>{label}</strong> · <code>{token}</code></p>
            <div className="foundation-elevation">
              <div className="foundation-specimen" style={{ boxShadow: variable(token) }} aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </Foundation>
  ),
}

