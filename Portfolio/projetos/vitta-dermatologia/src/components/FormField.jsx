import { CircleAlert } from 'lucide-react'

/** Campo de texto com label, mensagem de erro acessível e estado visual. */
export default function FormField({ id, label, error, hint, className = '', ...inputProps }) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.72rem] font-medium tracking-[0.16em] text-graphite uppercase">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className={`mt-2.5 block w-full rounded-xl border bg-ivory px-4 py-3.5 text-[0.95rem] text-graphite placeholder:text-graphite-soft/60 transition-[border-color,box-shadow] duration-300 outline-none focus:border-olive focus:ring-4 focus:ring-olive/15 ${
          error ? 'border-[#a2483a] focus:border-[#a2483a] focus:ring-[#a2483a]/15' : 'border-line hover:border-graphite/30'
        }`}
        {...inputProps}
      />
      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-graphite-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-xs text-[#a2483a]">
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.8} />
          {error}
        </p>
      )}
    </div>
  )
}
