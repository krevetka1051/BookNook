import type { Meta, StoryObj } from '@storybook/react-vite'
import { Foundation } from './Foundation'
import { sampleStyle } from './sampleStyle'

const meta = { title: 'Foundations/Spacing' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const steps = [4, 8, 12, 16, 24, 32, 48, 64]

export const Scale: Story = {
  name: 'Spacing',
  render: () => (
    <Foundation title="Spacing" intro="">
      <div className="foundation-grid">
        {steps.map((size) => {
          const token = `--space-${size}`
          return (
            <div className="foundation-card" key={token}>
              <p><code>{token}</code> · {size} px</p>
              <div className="foundation-bar" style={sampleStyle(token)} aria-hidden="true" />
            </div>
          )
        })}
      </div>
    </Foundation>
  ),
}
