import {
  Clock,
  Feather,
  HandHeart,
  HeartHandshake,
  Leaf,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react'

// Mapa explícito: mantém o tree-shaking do Lucide e permite referenciar ícones pelo nome nos dados.
const icons = { Clock, Feather, HandHeart, HeartHandshake, Leaf, Microscope, ShieldCheck, Sparkles, Stethoscope, Sun }

export default function Icon({ name, className = 'size-5', strokeWidth = 1.4, ...props }) {
  const Component = icons[name]
  if (!Component) return null
  return <Component aria-hidden="true" className={className} strokeWidth={strokeWidth} {...props} />
}
