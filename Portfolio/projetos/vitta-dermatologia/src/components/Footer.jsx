import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Container from './Container'
import Logo from './Logo'
import { navigation } from '../data/navigation'
import { siteConfig } from '../data/config'
import { socialIcons } from '../assets/icons/SocialIcons'

export default function Footer({ onOpenPrivacy }) {
  const { contact, social, agency } = siteConfig
  const year = new Date().getFullYear()

  return (
    <footer className="bg-graphite text-sand" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Rodapé
      </h2>
      <Container className="pt-20 pb-10">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-sand/75">
              Dermatologia clínica e estética com abordagem individualizada, base científica e atendimento acolhedor.
            </p>
            <ul className="mt-8 flex gap-3" aria-label="Redes sociais">
              {social.map(({ label, icon, href }) => {
                const SocialIcon = socialIcons[icon]
                const iconEl = <SocialIcon className="size-[18px]" />
                const classes =
                  'inline-flex size-11 items-center justify-center rounded-full border border-sand/20 text-sand transition-colors duration-300'
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className={`${classes} hover:border-gold hover:text-gold`}
                      >
                        {iconEl}
                      </a>
                    ) : (
                      <span
                        className={`${classes} opacity-60`}
                        title={`${label} — perfil a configurar (projeto demonstrativo)`}
                        role="img"
                        aria-label={`${label}: perfil a configurar`}
                      >
                        {iconEl}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
            <p className="text-[0.7rem] font-medium tracking-[0.22em] text-gold uppercase">Navegação</p>
            <ul className="mt-6 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sand/80 transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contato" className="text-sand/80 transition-colors hover:text-ivory">
                  Agendamento
                </a>
              </li>
            </ul>
          </nav>

          <address className="not-italic lg:col-span-3">
            <p className="text-[0.7rem] font-medium tracking-[0.22em] text-gold uppercase">Contato</p>
            <ul className="mt-6 space-y-4 text-sm text-sand/80">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <span>
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                {contact.phoneHref ? (
                  <a href={contact.phoneHref} className="hover:text-ivory">
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span>
                    {contact.phoneDisplay} <span className="text-sand/55">(demonstrativo)</span>
                  </span>
                )}
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <span className="break-all">{contact.email}</span>
              </li>
            </ul>
          </address>

          <div className="lg:col-span-3">
            <p className="text-[0.7rem] font-medium tracking-[0.22em] text-gold uppercase">Horários</p>
            <ul className="mt-6 space-y-2 text-sm text-sand/80">
              {contact.hours.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <a
              href="#inicio"
              className="mt-8 inline-flex items-center gap-2 text-sm text-sand/80 transition-colors hover:text-ivory"
            >
              <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.4} />
              Voltar ao topo
            </a>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-sand/15 p-5 text-xs leading-relaxed text-sand/70 sm:p-6">
          <strong className="font-medium text-sand">Projeto conceitual.</strong> A Vitta Dermatologia é uma clínica
          fictícia criada como case de portfólio da{' '}
          <a href={agency.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-4 hover:text-ivory">
            {agency.name}
          </a>
          . Profissionais, contatos, endereço e tratamentos são demonstrativos e não representam serviços reais. Este
          site não substitui consulta médica. Fotografias:{' '}
          <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-4 hover:text-ivory">
            Unsplash (licença Unsplash)
          </a>
          .
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-sand/15 pt-8 text-xs text-sand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Vitta Dermatologia · Conteúdo demonstrativo</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="cursor-pointer underline-offset-4 transition-colors hover:text-ivory hover:underline"
            >
              Política de privacidade
            </button>
            <p>
              Design &amp; desenvolvimento{' '}
              <a href={agency.url} target="_blank" rel="noopener noreferrer" className="text-sand/85 hover:text-ivory">
                Arventhis
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
