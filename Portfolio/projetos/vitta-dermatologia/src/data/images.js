/**
 * Fotografias via CDN do Unsplash (Licença Unsplash — uso livre, inclusive comercial).
 * O CDN entrega WebP/AVIF redimensionado sob demanda (auto=format), com srcset responsivo.
 * Para a versão final de um cliente real, substitua por fotos próprias da clínica.
 */

const BASE = 'https://images.unsplash.com/'
const WIDTHS = [480, 768, 1080, 1440]

// VITE_LOCAL_IMAGES=true: usa cópias locais em ./images/<id>.webp (hospedagens que bloqueiam CDNs externos)
const LOCAL = import.meta.env.VITE_LOCAL_IMAGES === 'true'

export function unsplash(id, { w = 1080, h, crop = 'entropy', q = 72 } = {}) {
  if (LOCAL) return `./images/${id}.webp`
  const params = new URLSearchParams({ w: String(w), q: String(q), auto: 'format', fit: 'crop', crop })
  if (h) params.set('h', String(h))
  return `${BASE}photo-${id}?${params}`
}

/** Gera src + srcSet mantendo a proporção (ratio = altura / largura). */
export function responsiveImage(id, { ratio, crop, widths = WIDTHS } = {}) {
  if (LOCAL) return { src: unsplash(id), srcSet: undefined }
  const build = (w) => unsplash(id, { w, h: ratio ? Math.round(w * ratio) : undefined, crop })
  return {
    src: build(widths[Math.min(2, widths.length - 1)]),
    srcSet: widths.map((w) => `${build(w)} ${w}w`).join(', '),
  }
}

export const photos = {
  heroPortrait: '1713207524097-596f3c17afc3',
  heroDetail: '1760895535234-2c39c57cf187',
  aboutInterior: '1759262151080-e05ba1c6294f',
  aboutCare: '1761718209835-c8586b7dcac0',
  evaluation: '1713085085470-fba013d67e65',
  peel: '1570172619644-dfd03ed5d881',
  cleansing: '1552693673-1bf958298935',
  serum: '1688614586206-70a039559217',
  products: '1739980104488-408eff709fff',
  prevention: '1554151228-14d9def656e4',
  lounge: '1693578538512-fc66f318c833',
  treatmentRoom: '1787651343620-8d5303006ecb',
  shelf: '1778451510207-24f1e204f465',
  vanity: '1765745520336-88acf0b84fe4',
  reading: '1778765412357-1716ca013509',
}
