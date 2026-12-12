import type { CSSProperties } from 'react'

export function variable(token: string) {
  return `var(${token})`
}

export function sampleStyle(token: string): CSSProperties {
  return { '--sample': variable(token) } as CSSProperties
}
