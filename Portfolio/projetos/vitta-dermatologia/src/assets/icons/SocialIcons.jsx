// Ícones de marca desenhados à mão (o Lucide não inclui logotipos de marcas).
const common = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function InstagramIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function FacebookIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M14.5 8.5H16V5.6a17 17 0 0 0-2.2-.1c-2.2 0-3.6 1.3-3.6 3.8v2.2H7.8v3.2h2.4V21h3V14.7h2.4l.4-3.2h-2.8V9.6c0-.8.3-1.1 1.3-1.1Z" />
    </svg>
  )
}

export function LinkedinIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.8v.01M11.5 16v-3.2c0-1.4.9-2.3 2-2.3s2 .9 2 2.3V16M11.5 10.5V16" />
    </svg>
  )
}

export const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
}
