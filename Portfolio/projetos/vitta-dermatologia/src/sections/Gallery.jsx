import { useCallback, useState } from 'react'
import { Expand } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import SectionTitle from '../components/SectionTitle'
import ResponsiveImage from '../components/ResponsiveImage'
import Lightbox from '../components/Lightbox'
import { gallery } from '../data/content'

// Composição editorial assimétrica (grid de 6 colunas no desktop)
const layout = [
  { cell: 'col-span-2 row-span-2 md:col-span-4', ratio: 0.9, sizes: '(min-width: 768px) 62vw, 92vw' },
  { cell: 'col-span-1 md:col-span-2', ratio: 1.1, sizes: '(min-width: 768px) 30vw, 46vw' },
  { cell: 'col-span-1 md:col-span-2', ratio: 1.1, sizes: '(min-width: 768px) 30vw, 46vw' },
  { cell: 'col-span-1 md:col-span-3', ratio: 0.75, sizes: '(min-width: 768px) 46vw, 46vw' },
  { cell: 'col-span-1 md:col-span-3', ratio: 0.75, sizes: '(min-width: 768px) 46vw, 46vw' },
]

export default function Gallery() {
  const [active, setActive] = useState(null)
  const total = gallery.items.length
  const navigate = useCallback((step) => setActive((current) => (current + step + total) % total), [total])

  return (
    <section id="estrutura" aria-labelledby="gallery-title" className="bg-graphite py-24 text-ivory sm:py-32 lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id="gallery-title"
            eyebrow={gallery.eyebrow}
            title={gallery.title}
            intro={gallery.intro}
            tone="light"
            className="lg:col-span-7"
          />
          <Reveal as="ul" delay={100} className="space-y-4 lg:col-span-4 lg:col-start-9">
            {gallery.highlights.map((item) => (
              <li key={item.label} className="flex items-center gap-4 border-b border-ivory/15 pb-4 text-sm text-sand">
                <Icon name={item.icon} className="size-[18px] text-gold" />
                {item.label}
              </li>
            ))}
          </Reveal>
        </div>

        <ul className="mt-16 grid auto-rows-[150px] grid-cols-2 gap-3 min-[480px]:auto-rows-[190px] sm:gap-4 md:auto-rows-[220px] md:grid-cols-6 lg:mt-20 lg:auto-rows-[270px] lg:gap-5">
          {gallery.items.map((item, index) => (
            <Reveal as="li" key={item.id} delay={index * 70} className={layout[index].cell}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className="img-zoom group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[20px] bg-ivory/5 text-left"
                aria-label={`Ampliar imagem: ${item.caption}`}
              >
                <ResponsiveImage id={item.id} alt={item.alt} ratio={layout[index].ratio} sizes={layout[index].sizes} />
                <span className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-graphite/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <span className="font-serif text-lg leading-tight text-ivory sm:text-2xl">{item.caption}</span>
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition-colors group-hover:bg-ivory group-hover:text-graphite sm:inline-flex">
                    <Expand aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </Container>

      <Lightbox items={gallery.items} index={active} onClose={() => setActive(null)} onNavigate={navigate} />
    </section>
  )
}
