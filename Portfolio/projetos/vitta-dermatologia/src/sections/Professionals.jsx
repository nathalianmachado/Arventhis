import { Info } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { professionals } from '../data/content'

export default function Professionals() {
  return (
    <section id="equipe" aria-labelledby="team-title" className="bg-sand-soft py-24 sm:py-32 lg:py-36">
      <Container>
        <SectionTitle
          id="team-title"
          eyebrow={professionals.eyebrow}
          title={professionals.title}
          intro={professionals.intro}
          align="center"
        />

        <ul className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20 lg:gap-8">
          {professionals.items.map((person, index) => (
            <Reveal as="li" key={person.name} delay={index * 100}>
              <article className="flex h-full flex-col rounded-[28px] border border-line bg-ivory p-7 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(41,43,39,0.45)] sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  {/* Monograma no lugar de foto: evita associar rostos reais a perfis fictícios */}
                  <div
                    aria-hidden="true"
                    className="relative flex size-24 items-center justify-center rounded-t-full rounded-b-[18px] bg-sand"
                  >
                    <span className="font-serif text-[2.1rem] text-olive-deep italic">{person.initials}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-3 py-1 text-[0.65rem] font-medium tracking-[0.14em] text-gold-deep uppercase">
                    <Info aria-hidden="true" className="size-3" strokeWidth={1.8} />
                    Perfil demonstrativo
                  </span>
                </div>
                <h3 className="mt-8 text-[1.9rem] leading-tight text-graphite">{person.name}</h3>
                <p className="mt-1 text-[0.72rem] font-medium tracking-[0.2em] text-olive-deep uppercase">
                  {person.role}
                </p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-graphite-soft">{person.bio}</p>
                <ul aria-label="Áreas de atenção" className="mt-7 flex flex-wrap gap-2">
                  {person.focus.map((tag) => (
                    <li key={tag} className="rounded-full bg-sand-soft px-3 py-1 text-xs text-graphite">
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-line pt-5 text-xs text-graphite-soft">
                  Registro profissional: <span className="italic">a ser informado pela clínica</span>
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
