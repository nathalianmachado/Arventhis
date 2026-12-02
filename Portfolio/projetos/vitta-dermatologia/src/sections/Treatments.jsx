import { ArrowUpRight } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import ResponsiveImage from '../components/ResponsiveImage'
import { treatments } from '../data/content'

export default function Treatments({ onSelect }) {
  return (
    <section id="tratamentos" aria-labelledby="treatments-title" className="py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionTitle
          id="treatments-title"
          eyebrow={treatments.eyebrow}
          title={treatments.title}
          intro={treatments.intro}
        />

        <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {treatments.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 100} className={index % 3 === 1 ? 'lg:mt-16' : ''}>
              <article className="group flex h-full flex-col">
                <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[24px] bg-sand">
                  <ResponsiveImage
                    id={item.image.id}
                    alt={item.image.alt}
                    ratio={1.25}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[0.68rem] font-medium tracking-[0.16em] text-graphite uppercase backdrop-blur">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col border-b border-line pt-7 pb-7">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-base text-gold-deep italic">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="text-[1.75rem] leading-tight text-graphite">{item.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite-soft">{item.text}</p>
                  <a
                    href="#contato"
                    onClick={() => onSelect?.(item.title)}
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-olive-deep transition-colors hover:text-graphite"
                  >
                    Agendar avaliação
                    <span className="sr-only"> para {item.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
