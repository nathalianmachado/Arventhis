import { ArrowUpRight, CircleAlert, Clock, Info, LoaderCircle, Mail, MapPin, MessageCircle, CircleCheck } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { contact, treatments } from '../data/content'
import { getWhatsAppLink, siteConfig } from '../data/config'
import { useContactForm } from '../hooks/useContactForm'

const ERROR = 'text-[#a2483a]'

function StatusMessage({ status, values }) {
  if (status === 'success') {
    return (
      <div role="status" className="flex gap-3 rounded-2xl border border-olive/30 bg-olive/10 p-5 text-sm text-graphite">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-olive-deep" strokeWidth={1.6} />
        <p>
          <strong className="font-medium">Solicitação enviada.</strong> Nossa equipe entrará em contato pelo canal
          escolhido para confirmar o melhor horário.
        </p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div role="alert" className="flex gap-3 rounded-2xl border border-[#a2483a]/30 bg-[#a2483a]/8 p-5 text-sm text-graphite">
        <CircleAlert aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${ERROR}`} strokeWidth={1.6} />
        <p>
          <strong className="font-medium">Não foi possível enviar agora.</strong> Verifique sua conexão e tente
          novamente em instantes.
        </p>
      </div>
    )
  }

  if (status === 'unconfigured') {
    const whatsapp = getWhatsAppLink(
      `Olá! Meu nome é ${values.name.trim()} e gostaria de agendar uma consulta na Vitta Dermatologia.` +
        (values.interest ? ` Tenho interesse em: ${values.interest}.` : ''),
    )
    return (
      <div role="status" className="rounded-2xl border border-gold/50 bg-sand/70 p-5 text-sm text-graphite">
        <div className="flex gap-3">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
          <p>
            <strong className="font-medium">Dados validados — envio não integrado.</strong> Este é um projeto
            demonstrativo e o formulário ainda não está conectado a um serviço de envio, por isso{' '}
            <strong className="font-medium">nenhuma informação foi enviada</strong>.
          </p>
        </div>
        {whatsapp && (
          <Button href={whatsapp} variant="primary" size="sm" icon={MessageCircle} iconPosition="left" className="mt-4">
            Continuar pelo WhatsApp
          </Button>
        )}
      </div>
    )
  }

  return null
}

export default function Contact({ interest }) {
  const { values, errors, touched, status, setField, onBlur, submit } = useContactForm({ interest })
  const whatsappLink = getWhatsAppLink()
  const show = (field) => (touched[field] ? errors[field] : undefined)
  const submitting = status === 'submitting'

  return (
    <section id="contato" aria-labelledby="contact-title" className="relative bg-sand-soft py-24 sm:py-32 lg:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Informações */}
        <div className="min-w-0 lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="contact-title" className="mt-5 text-[2.35rem] leading-[1.05] text-graphite sm:text-5xl lg:text-[3.5rem]">
              {contact.title}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-graphite-soft sm:text-[1.05rem]">{contact.intro}</p>
          </Reveal>

          <Reveal delay={100} className="mt-12 space-y-6">
            <dl className="divide-y divide-line border-y border-line text-sm">
              <div className="flex gap-4 py-5">
                <dt>
                  <Clock aria-hidden="true" className="size-[18px] text-olive-deep" strokeWidth={1.4} />
                  <span className="sr-only">Horários</span>
                </dt>
                <dd className="text-graphite">
                  {siteConfig.contact.hours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="flex gap-4 py-5">
                <dt>
                  <Mail aria-hidden="true" className="size-[18px] text-olive-deep" strokeWidth={1.4} />
                  <span className="sr-only">E-mail</span>
                </dt>
                <dd className="break-all text-graphite">{siteConfig.contact.email}</dd>
              </div>
              <div className="flex gap-4 py-5">
                <dt>
                  <MapPin aria-hidden="true" className="size-[18px] text-olive-deep" strokeWidth={1.4} />
                  <span className="sr-only">Endereço</span>
                </dt>
                <dd className="text-graphite">{siteConfig.contact.address.join(' · ')}</dd>
              </div>
            </dl>

            {whatsappLink ? (
              <Button href={whatsappLink} variant="secondary" icon={MessageCircle} iconPosition="left">
                Conversar pelo WhatsApp
              </Button>
            ) : (
              <p className="flex gap-3 rounded-2xl border border-dashed border-gold/60 p-4 text-xs leading-relaxed text-graphite-soft">
                <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <span>
                  Atendimento por WhatsApp disponível após configurar o número em{' '}
                  <code className="rounded bg-sand px-1 py-0.5 text-[0.7rem] break-all">VITE_WHATSAPP_NUMBER</code>{' '}
                  (projeto demonstrativo).
                </span>
              </p>
            )}
          </Reveal>
        </div>

        {/* Formulário */}
        <Reveal delay={150} className="min-w-0 lg:col-span-6 lg:col-start-7">
          <form
            noValidate
            onSubmit={submit}
            aria-labelledby="form-title"
            className="rounded-[28px] border border-line bg-ivory p-6 shadow-[0_40px_80px_-60px_rgba(41,43,39,0.5)] sm:p-10"
          >
            <h3 id="form-title" className="text-3xl text-graphite">
              Solicite seu agendamento
            </h3>
            <p className="mt-2 text-sm text-graphite-soft">Todos os campos são obrigatórios, exceto quando indicado.</p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 [&>*]:min-w-0">
              <FormField
                id="name"
                name="name"
                label="Nome completo"
                autoComplete="name"
                placeholder="Como podemos chamar você?"
                value={values.name}
                onChange={(e) => setField('name', e.target.value)}
                onBlur={() => onBlur('name')}
                error={show('name')}
                required
                className="sm:col-span-2"
              />
              <FormField
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                label="Telefone"
                autoComplete="tel-national"
                placeholder="(00) 00000-0000"
                value={values.phone}
                onChange={(e) => setField('phone', e.target.value)}
                onBlur={() => onBlur('phone')}
                error={show('phone')}
                required
              />
              <FormField
                id="email"
                name="email"
                type="email"
                inputMode="email"
                label="E-mail"
                autoComplete="email"
                placeholder="nome@email.com"
                value={values.email}
                onChange={(e) => setField('email', e.target.value)}
                onBlur={() => onBlur('email')}
                error={show('email')}
                required
              />
            </div>

            <fieldset
              className="mt-7"
              aria-describedby={show('preference') ? 'preference-error' : undefined}
            >
              <legend className="text-[0.72rem] font-medium tracking-[0.16em] text-graphite uppercase">
                Preferência de contato
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
                {contact.preferences.map((option) => (
                  <label key={option.value} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="preference"
                      value={option.value}
                      checked={values.preference === option.value}
                      onChange={(e) => setField('preference', e.target.value)}
                      className="peer sr-only"
                    />
                    <span className="flex items-center justify-center rounded-xl border border-line px-3 py-3 text-sm text-graphite transition-colors duration-300 peer-checked:border-olive peer-checked:bg-olive peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive hover:border-graphite/30">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
              {show('preference') && (
                <p id="preference-error" className={`mt-2 text-xs ${ERROR}`}>
                  {errors.preference}
                </p>
              )}
            </fieldset>

            <div className="mt-7">
              <label htmlFor="interest" className="block text-[0.72rem] font-medium tracking-[0.16em] text-graphite uppercase">
                Tratamento de interesse <span className="font-normal tracking-normal text-graphite-soft normal-case">(opcional)</span>
              </label>
              <select
                id="interest"
                name="interest"
                value={values.interest}
                onChange={(e) => setField('interest', e.target.value)}
                className="mt-2.5 block w-full cursor-pointer appearance-none rounded-xl border border-line bg-ivory select-chevron px-4 py-3.5 pr-11 text-[0.95rem] text-graphite transition-[border-color,box-shadow] duration-300 outline-none hover:border-graphite/30 focus:border-olive focus:ring-4 focus:ring-olive/15"
              >
                <option value="">Ainda não sei — quero uma avaliação</option>
                {treatments.items.map((item) => (
                  <option key={item.title} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-7">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-graphite-soft">
                <input
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={(e) => setField('consent', e.target.checked)}
                  onBlur={() => onBlur('consent')}
                  aria-invalid={show('consent') ? 'true' : 'false'}
                  aria-describedby={show('consent') ? 'consent-error' : undefined}
                  className="mt-1 size-4 shrink-0 cursor-pointer accent-olive"
                />
                <span>Concordo com o uso dos meus dados para retorno do contato, conforme a política de privacidade.</span>
              </label>
              {show('consent') && (
                <p id="consent-error" className={`mt-2 flex items-center gap-1.5 text-xs ${ERROR}`}>
                  <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.8} />
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="mt-8 space-y-5">
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting}
                icon={submitting ? LoaderCircle : ArrowUpRight}
                iconClassName={submitting ? 'animate-spin' : ''}
                aria-busy={submitting}
              >
                {submitting ? 'Enviando…' : 'Solicitar agendamento'}
              </Button>
              <div aria-live="polite">
                <StatusMessage status={status} values={values} />
              </div>
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
