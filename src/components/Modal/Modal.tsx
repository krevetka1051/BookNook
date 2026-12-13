import { useLayoutEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from '../Button/Button'
import styles from './Modal.module.css'

export interface ModalProps {
  open: boolean
  title: string
  children: ReactNode
  footer?: ReactNode
  className?: string
  onClose: () => void
  initialFocus?: 'title' | 'first-control'
}

export function Modal({ open, onClose, title, children, footer, className, initialFocus = 'title' }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const element = dialog.current
    if (!open || !element) return
    element.showModal()
    if (initialFocus === 'title') heading.current?.focus()
    else closeButton.current?.focus()

    // Close before React removes the dialog so the browser can restore focus.
    return () => {
      element.close()
      if (document.activeElement === document.body) {
        document.querySelector<HTMLElement>('main')?.focus()
      }
    }
  }, [open, initialFocus])

  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab' || event.defaultPrevented) return
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
      'button:enabled, a[href], input:enabled, select:enabled, textarea:enabled, [tabindex]'
    )).filter((item) => item.tabIndex >= 0 && item.getClientRects().length)
    const first = controls[0]
    const last = controls.at(-1)
    if (event.shiftKey && (event.target === first || event.target === heading.current)) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && event.target === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <dialog onKeyDown={keepFocus} className={[styles.root, className].filter(Boolean).join(' ')} ref={dialog} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose() }} onClose={() => { if (open && !dialog.current?.open) onClose() }}>
      <header className={styles.header}>
        <h2 ref={heading} id={titleId} tabIndex={-1}>{title}</h2>
        <Button ref={closeButton} size="small" variant="ghost" leadingIcon={X} aria-label="Close dialog" onClick={onClose} />
      </header>
      <div className={styles.content}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </dialog>
  )
}
