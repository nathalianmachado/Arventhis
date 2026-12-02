import Modal from './Modal'
import { siteConfig } from '../data/config'

const sections = [
  {
    title: 'Quais dados coletamos',
    text: 'Pelo formulário de agendamento: nome, telefone, e-mail e preferência de contato. Não coletamos dados de saúde por este site.',
  },
  {
    title: 'Para que usamos',
    text: 'Exclusivamente para retornar o seu contato e organizar o agendamento da consulta solicitada.',
  },
  {
    title: 'Compartilhamento',
    text: 'Os dados não são vendidos nem compartilhados com terceiros para fins comerciais. Podem ser processados por ferramentas de envio de formulário contratadas pela clínica.',
  },
  {
    title: 'Seus direitos (LGPD)',
    text: 'Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelos canais de contato da clínica.',
  },
  {
    title: 'Cookies',
    text: 'Esta página não utiliza cookies de rastreamento ou publicidade.',
  },
]

export default function PrivacyPolicy({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Política de privacidade" labelledBy="privacy-title">
      <p className="rounded-xl bg-sand/60 p-4 text-sm leading-relaxed text-graphite">
        <strong className="font-medium">Texto demonstrativo.</strong> {siteConfig.name} é um projeto conceitual. Antes
        da publicação real, esta política deve ser revisada pela clínica e por assessoria jurídica conforme a Lei
        Geral de Proteção de Dados (Lei nº 13.709/2018).
      </p>
      <div className="mt-8 space-y-7">
        {sections.map((section) => (
          <section key={section.title}>
            <h3 className="font-sans text-sm font-medium tracking-wide text-graphite">{section.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-graphite-soft">{section.text}</p>
          </section>
        ))}
      </div>
    </Modal>
  )
}
