import { useContext } from 'react'
import { PrototypeContext } from './context'

export function usePrototype() {
  const context = useContext(PrototypeContext)
  if (!context) throw new Error('BookNook prototype state is unavailable.')
  return context
}
