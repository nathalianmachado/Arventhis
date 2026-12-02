import { X } from 'lucide-react'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'

/** Diálogo modal acessível (foco preso, Esc fecha, clique no fundo fecha). */
export default function Modal({ open, onClose, title, labelledBy = 'modal-title', children }) {
  const ref = useFocusTrap(open, onClose)
  useLockBodyScroll(open)
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fade-in bg-graphite/55" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className="relative flex max-h-[88vh] w-full max-w-2xl animate-fade-up flex-col overflow-hidden rounded-t-3xl bg-ivory shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5 sm:px-10 sm:py-7">
          <h2 id={labelledBy} className="text-3xl leading-tight text-graphite">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-graphite/15 transition-colors hover:border-graphite/50"
          >
            <X className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-6 sm:px-10 sm:py-8">{children}</div>
      </div>
    </div>
  )
}
