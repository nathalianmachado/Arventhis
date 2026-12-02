import { useState } from 'react'
import { siteConfig } from '../data/config'

const initialValues = { name: '', phone: '', email: '', preference: 'whatsapp', interest: '', consent: false }

/** Máscara de telefone brasileiro: (00) 0000-0000 ou (00) 00000-0000 */
export function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits.length ? `(${digits}` : ''
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const phoneDigits = values.phone.replace(/\D/g, '')

  if (!name) errors.name = 'Informe seu nome.'
  else if (name.length < 3 || !/\s/.test(name)) errors.name = 'Informe nome e sobrenome.'

  if (!phoneDigits) errors.phone = 'Informe um telefone para contato.'
  else if (phoneDigits.length < 10) errors.phone = 'Telefone incompleto. Inclua o DDD.'

  if (!values.email.trim()) errors.email = 'Informe seu e-mail.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Digite um e-mail válido, como nome@email.com.'

  if (!values.preference) errors.preference = 'Escolha como prefere ser contatado.'
  if (!values.consent) errors.consent = 'É preciso concordar com o uso dos dados para retornarmos o contato.'

  return errors
}

/**
 * Estado, validação e envio do formulário de agendamento.
 * status: idle | submitting | success | error | unconfigured
 */
export function useContactForm({ interest = '' } = {}) {
  const [values, setValues] = useState({ ...initialValues, interest })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  // Sincroniza o tratamento escolhido nos cards (ajuste de estado durante a renderização)
  const [lastInterest, setLastInterest] = useState(interest)
  if (interest !== lastInterest) {
    setLastInterest(interest)
    setValues((current) => ({ ...current, interest }))
  }

  const setField = (field, rawValue) => {
    const value = field === 'phone' ? formatPhone(rawValue) : rawValue
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
    if (status !== 'idle' && status !== 'submitting') setStatus('idle')
  }

  const onBlur = (field) => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors(validate(values))
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, phone: true, email: true, preference: true, consent: true })

    if (Object.keys(found).length) {
      const firstField = Object.keys(found)[0]
      event.currentTarget.querySelector(`[name="${firstField}"]`)?.focus()
      return
    }

    const { endpoint } = siteConfig.form
    if (!endpoint) {
      // Sem integração: não simulamos sucesso.
      setStatus('unconfigured')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nome: values.name.trim(),
          telefone: values.phone,
          email: values.email.trim(),
          preferencia_contato: values.preference,
          interesse: values.interest || null,
          origem: 'Landing page Vitta Dermatologia',
        }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus('success')
      setValues(initialValues)
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  return { values, errors, touched, status, setField, onBlur, submit }
}
