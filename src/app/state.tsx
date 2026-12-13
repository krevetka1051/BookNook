import { useEffect, useState, type ReactNode } from 'react'
import { initialState, type PrototypeState } from './data'
import { PrototypeContext } from './context'

const storageKey = 'booknook-prototype-v1'

function loadState(): PrototypeState {
  try {
    const value = localStorage.getItem(storageKey)
    if (!value) return initialState
    const saved: PrototypeState = { ...initialState, ...JSON.parse(value) }
    // Older snapshots may predate new public collections. Never restore a deleted personal shelf.
    const missing = initialState.collections.filter((item) =>
      item.ownerId !== saved.me.id && !saved.collections.some((existing) => existing.id === item.id))
    return { ...saved, collections: [...saved.collections, ...missing] }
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
