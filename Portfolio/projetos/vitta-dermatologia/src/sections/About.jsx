import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import ResponsiveImage from '../components/ResponsiveImage'
import { about } from '../data/content'

export default function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="py-24 sm:py-32 lg:py-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Imagens */}
        <Reveal className="relative self-start lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand">
            <ResponsiveImage
              id={about.images.main.id}
              alt={about.images.main.alt}
              ratio={1.25}
              sizes="(min-width: 1024px) 38vw, 92vw"
            />
          </div>
          <div className="absolute -right-2 -bottom-10 w-[46%] overflow-hidden rounded-t-[999px] rounded-b-[20px] border-[6px] border-ivory bg-sand sm:-right-8 lg:-right-14">
            <div className="aspect-[3/4]">
              <ResponsiveImage
                id={about.images.detail.id}
                alt={about.images.detail.alt}
                ratio={1.333}
                widths={[320, 640]}
                sizes="(min-width: 1024px) 18vw, 45vw"
              />
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="mt-5 text-[2.35rem] leading-[1.05] text-graphite sm:text-5xl lg:text-[3.5rem]">
              {about.title}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 font-serif text-2xl leading-snug text-graphite sm:text-[1.7rem]">{about.lead}</p>
            <p className="mt-6 text-base leading-relaxed text-graphite-soft sm:text-[1.05rem]">{about.body}</p>
          </Reveal>

          <ul className="mt-12 divide-y divide-line border-y border-line">
            {about.pillars.map((pillar, index) => (
              <Reveal as="li" key={pillar.title} delay={index * 90} className="flex gap-5 py-6 sm:gap-7">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sand-soft text-olive-deep">
                  <Icon name={pillar.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-medium text-graphite">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite-soft">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
