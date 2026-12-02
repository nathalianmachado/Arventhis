import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import SectionTitle from '../components/SectionTitle'
import { specialties } from '../data/content'

export default function Specialties() {
  return (
    <section
      id="especialidades"
      aria-labelledby="specialties-title"
      className="relative bg-sand-soft py-24 sm:py-32 lg:py-36"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id="specialties-title"
            eyebrow={specialties.eyebrow}
            title={specialties.title}
            className="lg:col-span-7"
          />
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <p className="text-base leading-relaxed text-graphite-soft">{specialties.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid border-t border-graphite/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {specialties.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={index * 90}
              className="group relative border-b border-graphite/15 px-1 py-10 transition-colors duration-500 hover:bg-ivory sm:px-7 sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg text-gold-deep italic">{String(index + 1).padStart(2, '0')}</span>
                <span className="inline-flex size-11 items-center justify-center rounded-full border border-olive/30 text-olive-deep transition-colors duration-500 group-hover:border-olive group-hover:bg-olive group-hover:text-ivory">
                  <Icon name={item.icon} className="size-[18px]" />
                </span>
              </div>
              <h3 className="mt-12 text-[1.85rem] leading-tight text-graphite">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-graphite-soft">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
