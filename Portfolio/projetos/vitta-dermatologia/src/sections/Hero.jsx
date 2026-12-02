import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Container from '../components/Container'
import Button from '../components/Button'
import ResponsiveImage from '../components/ResponsiveImage'
import { hero } from '../data/content'
import { photos } from '../data/images'

/** Destaca uma palavra do título em itálico (assinatura editorial). */
function EditorialTitle({ text, emphasis }) {
  const [before, after] = text.split(emphasis)
  return (
    <>
      {before}
      <em className="font-normal text-olive-deep italic">{emphasis}</em>
      {after}
    </>
  )
}

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-[4.75rem]">
      {/* Bloco orgânico de fundo */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 hidden h-[88%] w-[42%] rounded-bl-[180px] bg-sand-soft lg:block"
      />

      <Container className="relative grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-28">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="eyebrow animate-fade-up">{hero.eyebrow}</p>

          <h1
            id="hero-title"
            className="mt-7 animate-fade-up text-[2.6rem] leading-[1.02] text-graphite [animation-delay:80ms] min-[400px]:text-5xl sm:text-6xl xl:text-[4.75rem]"
          >
            <EditorialTitle text={hero.title} emphasis="ciência" />
          </h1>

          <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-graphite-soft [animation-delay:160ms] sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] min-[440px]:flex-row min-[440px]:items-center sm:gap-4">
            <Button href={hero.primaryCta.href} size="lg" icon={ArrowUpRight}>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="secondary" icon={ArrowDown}>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul
            aria-label="Nossos pilares"
            className="mt-14 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-7 text-[0.7rem] font-medium tracking-[0.22em] text-graphite-soft uppercase [animation-delay:320ms]"
          >
            {hero.pillars.map((pillar, index) => (
              <li key={pillar} className="flex items-center gap-5">
                {index > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-gold" />}
                {pillar}
              </li>
            ))}
          </ul>
        </div>

        {/* Composição visual */}
        <div className="relative mx-auto w-full max-w-[540px] animate-fade-up [animation-delay:200ms] lg:col-span-6 lg:max-w-none lg:pl-8 xl:pl-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -top-5 -right-3 size-28 rounded-full border border-gold/60 sm:-right-6 sm:size-36"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-sand">
              <ResponsiveImage
                id={photos.heroPortrait}
                ratio={1.25}
                crop="faces"
                priority
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 540px, 92vw"
                alt="Retrato de mulher com pele natural e sardas sobre fundo bege"
              />
            </div>

            <div className="absolute -bottom-8 -left-2 hidden aspect-square w-[34%] overflow-hidden rounded-[22px] border-[6px] border-ivory bg-sand shadow-[0_24px_50px_-28px_rgba(41,43,39,0.45)] min-[480px]:block sm:-left-10">
              <ResponsiveImage
                id={photos.heroDetail}
                ratio={1}
                sizes="220px"
                widths={[240, 480]}
                alt="Frascos de dermocosméticos em tons neutros"
              />
            </div>

            <div className="absolute right-3 -bottom-10 max-w-[15rem] rounded-2xl border border-line bg-ivory/95 p-5 shadow-[0_24px_50px_-30px_rgba(41,43,39,0.5)] backdrop-blur sm:-right-4 sm:p-6">
              <p className="font-serif text-xl leading-tight text-graphite">{hero.card.title}</p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-graphite-soft">{hero.card.text}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
