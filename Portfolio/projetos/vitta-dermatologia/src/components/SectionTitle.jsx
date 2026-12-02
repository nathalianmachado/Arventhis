import Reveal from './Reveal'

/** Cabeçalho editorial de seção: eyebrow + título serifado + texto de apoio. */
export default function SectionTitle({ id, eyebrow, title, intro, align = 'left', tone = 'dark', className = '' }) {
  const centered = align === 'center'
  const light = tone === 'light'
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${centered ? 'justify-center' : ''} ${light ? 'text-sand!' : ''}`}>{eyebrow}</p>
      )}
      <h2
        id={id}
        className={`mt-5 text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem] ${light ? 'text-ivory' : 'text-graphite'}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-[1.05rem] ${light ? 'text-sand/85' : 'text-graphite-soft'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
