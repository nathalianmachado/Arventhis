import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Container from './Container'
import Button from './Button'
import Logo from './Logo'
import { navigation, primaryCta } from '../data/navigation'
import { siteConfig } from '../data/config'
import { useScrolled } from '../hooks/useScrolled'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { useFocusTrap } from '../hooks/useFocusTrap'

const sectionIds = navigation.map((item) => item.href.slice(1))

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(16)
  const active = useActiveSection(sectionIds)
  const close = () => setOpen(false)
  const panelRef = useFocusTrap(open, close)
  useLockBodyScroll(open)

  // No menu mobile, a rolagem até a âncora só acontece depois que o body é destravado.
  const pendingHash = useRef(null)
  const navigateFromMenu = (event, href) => {
    event.preventDefault()
    pendingHash.current = href
    setOpen(false)
  }
  useEffect(() => {
    if (open || !pendingHash.current) return
    const href = pendingHash.current
    pendingHash.current = null
    const target = document.querySelector(href)
    if (!target) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    try {
      history.pushState(null, '', href)
    } catch {
      // ambientes em sandbox podem bloquear o histórico; a rolagem já aconteceu
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        // Sem backdrop-filter com o menu aberto: ele criaria um containing block e quebraria o painel `fixed`.
        open
          ? 'border-b border-line/70 bg-ivory'
          : scrolled
            ? 'border-b border-line/70 bg-ivory/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-[4.75rem] items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${siteConfig.name} — voltar ao início`} className="shrink-0" onClick={close}>
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navigation.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-2 text-[0.8125rem] tracking-[0.04em] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 hover:text-graphite hover:after:scale-x-100 ${
                      isActive ? 'text-graphite after:scale-x-100' : 'text-graphite-soft after:scale-x-0'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={primaryCta.href} size="sm" icon={ArrowUpRight}>
              {primaryCta.label}
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-graphite/15 text-graphite transition-colors hover:border-graphite/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-x-0 top-[4.75rem] bottom-0 overflow-y-auto bg-ivory lg:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between py-10">
          <nav aria-label="Navegação móvel">
            <ul className="divide-y divide-line">
              {navigation.map((item, index) => (
                <li key={item.href} className="animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <a
                    href={item.href}
                    onClick={(event) => navigateFromMenu(event, item.href)}
                    className="flex items-baseline justify-between py-4 font-serif text-[2rem] leading-none text-graphite transition-colors hover:text-olive-deep"
                  >
                    {item.label}
                    <span className="font-sans text-xs tracking-[0.2em] text-gold-deep">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 space-y-5">
            <Button
              href={primaryCta.href}
              size="lg"
              className="w-full"
              icon={ArrowUpRight}
              onClick={(event) => navigateFromMenu(event, primaryCta.href)}
            >
              {primaryCta.label}
            </Button>
            <p className="text-center text-xs text-graphite-soft">{siteConfig.contact.hours[0]}</p>
          </div>
        </Container>
      </div>
    </header>
  )
}
