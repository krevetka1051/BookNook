import { StatusMessage } from '../components/StatusMessage/StatusMessage'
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
  const [temporary, setTemporary] = useState(false)
  const [state, update] = useState(loadState)
  useEffect(() => {
    let failed = false
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      failed = true
    }
    // Storage quota and browser permissions are only known after attempting the write.
    // oxlint-disable-next-line react/set-state-in-effect
    setTemporary(failed)
  }, [state])
  return <PrototypeContext.Provider value={{ state, update }}>
    {temporary && <StatusMessage variant="warning" live>
      Browser storage is unavailable. Changes are temporary and may be lost when you refresh or close this tab.
    </StatusMessage>}
    {children}
  </PrototypeContext.Provider>
}
