import { MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '../data/config'
import { useScrolled } from '../hooks/useScrolled'

/** Botão flutuante de WhatsApp — só aparece quando o número está configurado. */
export default function WhatsAppFloat() {
  const visible = useScrolled(600)
  const href = getWhatsAppLink()
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp (abre em nova aba)"
      className={`fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-olive text-ivory shadow-[0_16px_40px_-16px_rgba(41,43,39,0.6)] transition-[opacity,transform,background-color] duration-500 hover:bg-olive-deep sm:right-8 sm:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      tabIndex={visible ? 0 : -1}
    >
      <MessageCircle className="size-6" strokeWidth={1.5} />
    </a>
  )
}
