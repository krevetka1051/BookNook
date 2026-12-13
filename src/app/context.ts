import { createContext } from 'react'
import type { PrototypeState } from './data'

type UpdateState = (update: (current: PrototypeState) => PrototypeState) => void
export const PrototypeContext = createContext<{ state: PrototypeState; update: UpdateState } | null>(null)
