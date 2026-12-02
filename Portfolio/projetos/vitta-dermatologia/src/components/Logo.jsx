/** Logotipo tipográfico VITTA DERMATOLOGIA. */
export default function Logo({ tone = 'dark', className = '' }) {
  const light = tone === 'light'
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`font-serif text-[1.7rem] font-medium tracking-[0.32em] ${light ? 'text-ivory' : 'text-graphite'}`}
      >
        VITTA
      </span>
      <span
        className={`mt-1 pl-[0.1em] font-sans text-[0.56rem] font-medium tracking-[0.42em] ${light ? 'text-sand/80' : 'text-olive-deep'}`}
      >
        DERMATOLOGIA
      </span>
    </span>
  )
}
