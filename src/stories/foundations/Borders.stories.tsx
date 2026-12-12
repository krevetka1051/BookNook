import type { Meta, StoryObj } from '@storybook/react-vite'
import { Foundation } from './Foundation'
import { variable } from './sampleStyle'

const meta = { title: 'Foundations/Borders' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const examples = [
  ['--border-width', '1 px', 'Standard width'],
  ['--border-width-emphasized', '2 px', 'Selected or emphasized elements'],
  ['--color-border', 'Default color', 'Visual separation between surfaces'],
  ['--color-border-interactive', 'Interactive color', 'Visible edges for controls. Tab to see'],
] as const

export const Samples: Story = {
  name: 'Borders',
  render: () => (
    <Foundation title="Borders" intro="Use subtle lines for grouping and a higher-contrast color to identify controls.">
      <div className="foundation-grid">
        {examples.map(([token, label, description]) => (
          <article className="foundation-card" key={token}>
            <p><strong>{label}</strong> · <code>{token}</code></p>
            
            {token === '--color-border-interactive' ? (
              <button type="button" className="foundation-specimen" style={{ borderColor: variable(token) }}>
                Focus sample
              </button>
            ) : (
              <div className="foundation-specimen" style={{ borderWidth: token.startsWith('--border-width') ? variable(token) : undefined, borderColor: variable('--color-border') }} aria-hidden="true" />
            )}
            
            <p>{description}</p>
          </article>
        ))}
      </div>
    </Foundation>
  ),
}

