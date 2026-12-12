import { useEffect, useId, useRef, type ReactNode } from 'react'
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

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      element.showModal()
      if (initialFocus === 'title') heading.current?.focus()
      else closeButton.current?.focus()
    }
    if (!open && element.open) element.close()
  }, [open, initialFocus])

  return (
    <dialog className={[styles.root, className].filter(Boolean).join(' ')} ref={dialog} aria-labelledby={titleId}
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
