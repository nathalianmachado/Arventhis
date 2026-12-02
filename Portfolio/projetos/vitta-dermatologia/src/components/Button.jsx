const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-sans text-sm font-medium tracking-[0.02em] transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-[var(--ease-soft)] focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer select-none whitespace-nowrap'

const variants = {
  primary: 'bg-olive text-ivory hover:bg-olive-deep hover:shadow-[0_10px_30px_-12px_rgba(79,92,70,0.6)]',
  secondary: 'border border-graphite/25 text-graphite hover:border-graphite hover:bg-graphite hover:text-ivory',
  light: 'bg-ivory text-graphite hover:bg-sand',
  outlineLight: 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-graphite',
  link: 'rounded-none px-0! py-0! text-graphite underline decoration-gold decoration-1 underline-offset-[6px] hover:text-olive-deep hover:decoration-olive',
}

const sizes = {
  sm: 'px-5 py-2.5',
  md: 'px-7 py-3.5',
  lg: 'px-8 py-4 text-[0.95rem]',
}

/**
 * Botão polimórfico: renderiza <a> quando recebe `href`, senão <button>.
 * Links externos ganham target/rel seguros automaticamente.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  external,
  iconClassName = '',
  type = 'button',
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon aria-hidden="true" className={`size-4 shrink-0 ${iconClassName}`} strokeWidth={1.6} />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon
          aria-hidden="true"
          className={`size-4 shrink-0 ${iconClassName} transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-0.5`}
          strokeWidth={1.6}
        />
      )}
    </>
  )

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
