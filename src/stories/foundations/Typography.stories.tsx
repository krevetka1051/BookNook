import type { Meta, StoryObj } from '@storybook/react-vite'
import { Foundation } from './Foundation'

const meta = { title: 'Foundations/Typography' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const examples = [
  ['p', 'Logo', '--size-h1', 'Forum', '40 px', 400, 1.25, 'BookNook', 'type-logo'],
  ['h1', 'H1', '--size-h1', 'Forum', '40 px', 400, 1.25, 'A room full of stories', undefined],
  ['h2', 'H2', '--size-h2', 'Forum', '32 px', 400, 1.25, 'The winter reading list', undefined],
  ['p', 'Prominent book title', '--size-h2', 'Forum', '32 px', 400, 1.25, 'The Seven Dials Mystery', 'type-book-title'],
  ['h3', 'H3', '--size-h3', 'Lato', '22 px', 700, 1.25, 'From the bookshelf', undefined],
  ['p', 'Body and UI text', '--size-body', 'Lato', '16 px', 400, 1.6, 'The Seven Dials Mystery by Agatha Christie kept me guessing until the final chapter.', undefined],
  ['small', 'Caption', '--size-caption', 'Lato', '14 px', 400, 1.5, 'Added to your reading list', undefined],
] as const

export const Scale: Story = {
  name: 'Typography',
  render: () => (
    <Foundation title="Typography">
      {examples.map(([Element, role, token, family, size, weight, leading, sample, className]) => (
        <div className="foundation-card" key={role}>
          <p className="foundation-meta">{role} · <code>{token}</code> · {family} · {size} · {weight} weight · {leading} line height</p>
          <Element className={className}>{sample}</Element>
        </div>
      ))}
      <div className="foundation-card">
        <p className="foundation-meta">Buttons and navigation · <code>--size-control</code> · Lato · 16 px · 700 weight · 1.6 line height</p>
        <div><button type="button">Add to reading list</button></div>
      </div>
      <div className="foundation-card">
        <p className="foundation-meta">Inputs and labels · <code>--size-body</code> · Lato · 16 px · 400 weight · 1.6 line height</p>
        <label htmlFor="typography-book-title">Book title</label>
        <input id="typography-book-title" defaultValue="The Seven Dials Mystery" />
      </div>
    </Foundation>
  ),
}
