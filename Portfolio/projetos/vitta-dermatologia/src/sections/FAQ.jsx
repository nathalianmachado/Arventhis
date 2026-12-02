import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import { faq } from '../data/content'

function AccordionItem({ item, open, onToggle }) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <li className="border-b border-line">
      <h3 className="font-sans">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left sm:py-7"
        >
          <span className="text-base font-medium text-graphite transition-colors group-hover:text-olive-deep sm:text-[1.05rem]">
            {item.q}
          </span>
          <span
            aria-hidden="true"
            className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-soft)] ${
              open ? 'rotate-45 border-olive bg-olive text-ivory' : 'border-graphite/20 text-graphite group-hover:border-olive'
            }`}
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-soft)] ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pr-12 pb-7 text-sm leading-relaxed text-graphite-soft sm:text-[0.95rem]">{item.a}</p>
        </div>
      </div>
    </li>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 sm:py-32 lg:py-40">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionTitle id="faq-title" eyebrow={faq.eyebrow} title={faq.title} intro={faq.intro} />
            <Reveal delay={150} className="mt-10">
              <Button href="#contato" variant="secondary">
                Falar com a equipe
              </Button>
            </Reveal>
          </div>
        </div>

        <Reveal as="ul" delay={100} className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faq.items.map((item, index) => (
            <AccordionItem
              key={item.q}
              item={item}
              open={openIndex === index}
              onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
