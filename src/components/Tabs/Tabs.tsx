import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import styles from './Tabs.module.css'

interface Tab {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  label: string
  tabs: readonly Tab[]
  value: string
  onValueChange: (id: string) => void
}

export function Tabs({ label, tabs, value, onValueChange }: TabsProps) {
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const enabled = tabs.filter((tab) => !tab.disabled)
  const active = enabled.find((tab) => tab.id === value) ?? enabled[0]

  function navigate(event: KeyboardEvent<HTMLButtonElement>, tab: Tab) {
    const index = enabled.indexOf(tab)
    let next: Tab | undefined
    switch (event.key) {
      case 'ArrowRight': next = enabled[(index + 1) % enabled.length]; break
      case 'ArrowLeft': next = enabled[(index - 1 + enabled.length) % enabled.length]; break
      case 'Home': next = enabled[0]; break
      case 'End': next = enabled.at(-1); break
      default: return
    }
    event.preventDefault()
    if (next) {
      onValueChange(next.id)
      const buttons = list.current?.querySelectorAll<HTMLButtonElement>('button:enabled')
      buttons?.[enabled.indexOf(next)]?.focus()
    }
  }

  return (
    <div>
      <div ref={list} className={styles.list} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button key={tab.id} id={`${id}-tab-${tab.id}`} type="button" role="tab" disabled={tab.disabled}
            tabIndex={active === tab ? 0 : -1} aria-selected={active === tab} aria-controls={`${id}-panel-${tab.id}`}
            onClick={() => onValueChange(tab.id)} onKeyDown={(event) => navigate(event, tab)}>
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} id={`${id}-panel-${tab.id}`} role="tabpanel" aria-labelledby={`${id}-tab-${tab.id}`}
          tabIndex={0} hidden={active !== tab} className={styles.panel}>
          <h2 className="sr-only">{tab.label}</h2>
          {tab.content}
        </div>
      ))}
    </div>
  )
}
