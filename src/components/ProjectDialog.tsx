import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import * as motion from 'motion/react-m'
import type { MotionProps } from 'motion/react'
import './ProjectDialog.css'

type ProjectDialogProps = {
  trigger: { text: string; className?: string; animation?: MotionProps }
  label: string
  title: string
  source: { href: string; text: string }
  children: ReactNode
  className?: string
}

export default function ProjectDialog({ trigger, label, title, source, children, className = '' }: ProjectDialogProps) {
  const id = useId()
  const opener = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  function openDialog() {
    const panel = dialog.current
    if (!panel || document.querySelector('dialog[open]')) return
    panel.toggleAttribute('data-gutter', window.innerWidth > document.documentElement.clientWidth)
    panel.showModal()
    panel.scrollTop = 0
    heading.current?.focus({ preventScroll: true })
  }

  // Keep Tab inside the modal, including the first Shift+Tab from the heading.
  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    if (event.shiftKey && event.target !== close.current) {
      event.preventDefault()
      close.current?.focus()
    } else if (!event.shiftKey && event.target === close.current) {
      event.preventDefault()
      link.current?.focus()
    }
  }

  return (
    <>
      <motion.button
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        aria-label={`${trigger.text} — ${title}`}
        className={`portfolio-link project-link font-semibold underline ${trigger.className ?? ''}`}
        onClick={openDialog}
        {...trigger.animation}
      >
        {trigger.text} <span aria-hidden="true">↗</span>
      </motion.button>
      {createPortal(
        <dialog
          ref={dialog}
          aria-labelledby={`${id}-label ${id}-title`}
          className={`project-dialog m-auto overscroll-contain rounded-[18px] border border-copper bg-ivory text-walnut ${className}`}
          onKeyDown={trapFocus}
          onClose={() => opener.current?.focus({ preventScroll: true })}
          onClick={event => {
            const panel = event.currentTarget
            if (event.target !== panel) return
            const rect = panel.getBoundingClientRect()
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) panel.close()
          }}
        >
          <div className="dialog-panel">
            <p id={`${id}-label`} className="dialog-label">{label}</p>
            <h2 id={`${id}-title`} ref={heading} tabIndex={-1} className="dialog-title font-display font-medium">
              {title}
            </h2>
            {children}
            <footer className="dialog-footer flex flex-wrap justify-between font-semibold">
              <a ref={link} href={source.href} target="_blank" rel="noopener noreferrer" className="text-bronze underline">
                {source.text}
              </a>
              <button type="button" ref={close} className="dialog-close" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </footer>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  )
}
