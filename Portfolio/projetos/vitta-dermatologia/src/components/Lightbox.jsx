import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { unsplash } from '../data/images'

/** Visualizador de imagens em tela cheia, com navegação por setas do teclado. */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const open = index !== null
  const ref = useFocusTrap(open, onClose)
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onNavigate])

  if (!open) return null
  const item = items[index]
  const control =
    'inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-graphite'

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria — imagem ${index + 1} de ${items.length}`}
      className="fixed inset-0 z-[70] flex animate-fade-in flex-col bg-graphite/95 text-ivory"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6">
        <p className="text-xs tracking-[0.2em] text-sand/80 uppercase" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {item.caption}
        </p>
        <button type="button" onClick={onClose} aria-label="Fechar galeria" className={control}>
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-24">
        <img
          key={item.id}
          src={unsplash(item.id, { w: 1600, q: 78 })}
          alt={item.alt}
          className="max-h-full max-w-full animate-fade-in rounded-2xl object-contain"
        />
      </div>

      <div className="flex justify-center gap-3 pb-6 sm:pointer-events-none sm:absolute sm:inset-x-6 sm:top-1/2 sm:-translate-y-1/2 sm:justify-between sm:pb-0">
        <button type="button" onClick={() => onNavigate(-1)} aria-label="Imagem anterior" className={`${control} sm:pointer-events-auto`}>
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => onNavigate(1)} aria-label="Próxima imagem" className={`${control} sm:pointer-events-auto`}>
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
