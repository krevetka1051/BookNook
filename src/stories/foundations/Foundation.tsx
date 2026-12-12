import type { ReactNode } from 'react'
import { sampleStyle } from './sampleStyle'
import './foundation.css'

export function Foundation({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <main className="foundation">
      <h1>{title}</h1>
      {intro && <p className="foundation-intro">{intro}</p>}
      {children}
    </main>
  )
}

export function ColorGrid({ samples }: { samples: readonly string[] }) {
  return (
    <div className="foundation-grid">
      {samples.map((token) => (
        <article key={token} className="foundation-card">
          <div className="foundation-swatch" style={sampleStyle(token)} aria-hidden="true" />
          <code>{token}</code>
        </article>
      ))}
    </div>
  )
}
