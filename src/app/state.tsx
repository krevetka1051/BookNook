import { useEffect, useState, type ReactNode } from 'react'
import { initialState, type PrototypeState } from './data'
import { PrototypeContext } from './context'

const storageKey = 'booknook-prototype-v1'

function loadState(): PrototypeState {
  try {
    const value = localStorage.getItem(storageKey)
    return value ? { ...initialState, ...JSON.parse(value) } : initialState
  } catch {
    return initialState
  }
}

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [state, update] = useState(loadState)
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // Keep the prototype usable if browser storage is unavailable.
    }
  }, [state])
  return <PrototypeContext.Provider value={{ state, update }}>{children}</PrototypeContext.Provider>
}
