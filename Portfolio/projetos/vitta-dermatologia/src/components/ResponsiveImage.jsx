import { responsiveImage } from '../data/images'

/**
 * Imagem responsiva com srcset, dimensões intrínsecas (evita CLS) e lazy-loading.
 * `ratio` = altura / largura.
 */
export default function ResponsiveImage({
  id,
  alt,
  ratio = 1.25,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  crop,
  widths,
  className = '',
  ...props
}) {
  const { src, srcSet } = responsiveImage(id, { ratio, crop, widths })
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={1080}
      height={Math.round(1080 * ratio)}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${className}`}
      {...props}
    />
  )
}
