/**
 * Configuração central da Vitta Dermatologia.
 *
 * PROJETO CONCEITUAL — todos os contatos abaixo são demonstrativos.
 * Para publicar com dados reais, preencha as variáveis em `.env`
 * (veja `.env.example`) ou edite os valores de fallback deste arquivo.
 */

const env = import.meta.env

export const siteConfig = {
  name: 'Vitta Dermatologia',
  shortName: 'Vitta',
  tagline: 'Dermatologia clínica e estética',
  isDemo: true,

  agency: {
    name: 'Arventhis Soluções Digitais',
    url: 'https://arventhis.com.br',
  },

  contact: {
    // Exibição apenas — formato claramente fictício
    phoneDisplay: '(00) 0000-0000',
    phoneHref: '', // ex.: 'tel:+550000000000' — vazio desativa o link
    email: 'ola@vitta.exemplo',
    address: ['Endereço demonstrativo', 'Cidade — UF'],
    hours: ['Segunda a sexta · 8h às 19h', 'Sábado · 8h às 12h'],
  },

  whatsapp: {
    // Somente dígitos, formato internacional (55 + DDD + número). Vazio = não configurado.
    number: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    defaultMessage:
      'Olá! Gostaria de agendar uma consulta na Vitta Dermatologia.',
  },

  form: {
    // Endpoint que recebe POST JSON. Vazio = envio não integrado (o formulário informa isso ao usuário).
    endpoint: env.VITE_FORM_ENDPOINT || '',
  },

  social: [
    { label: 'Instagram', icon: 'instagram', href: '' },
    { label: 'Facebook', icon: 'facebook', href: '' },
    { label: 'LinkedIn', icon: 'linkedin', href: '' },
  ],
}

/** Retorna o link do WhatsApp ou `null` quando o número não estiver configurado. */
export function getWhatsAppLink(message = siteConfig.whatsapp.defaultMessage) {
  const { number } = siteConfig.whatsapp
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
