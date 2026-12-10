import { site } from '@/data/site'

const base = site.photo.replace(/\.png$/, '')
const srcSet = (ext: string) => `${base}-640.${ext} 640w, ${base}-1024.${ext} 1024w`

/**
 * Retrato optimizado: AVIF → WebP → PNG original como respaldo.
 * Regenera las variantes con `npm run images` si cambias la foto.
 */
export function Portrait({ alt, sizes, className }: { alt: string; sizes: string; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={site.photo}
        alt={alt}
        width={1024}
        height={1024}
        decoding="async"
        fetchPriority="high"
        className={className}
      />
    </picture>
  )
}
