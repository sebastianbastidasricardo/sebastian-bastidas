import type { InstitutionId } from '@/data/site'

/**
 * Logos oficiales en blanco (public/logos/<id>.webp).
 * Cada alto está ajustado a ojo para que todos pesen visualmente lo mismo.
 */
const logos: Record<InstitutionId, { width: number; height: number; className: string }> = {
  microsoft: { width: 410, height: 88, className: 'h-[34px]' },
  javeriana: { width: 219, height: 288, className: 'h-[116px]' },
  unesco: { width: 270, height: 208, className: 'h-[80px]' },
  sena: { width: 230, height: 224, className: 'h-[58px]' },
  worldquant: { width: 430, height: 144, className: 'h-[36px]' },
  helsinki: { width: 308, height: 244, className: 'h-[62px]' },
}

export function InstitutionMark({ id }: { id: InstitutionId }) {
  const { className, ...size } = logos[id]
  return (
    <img
      src={`/logos/${id}.webp`}
      {...size}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`w-auto max-w-none ${className}`}
    />
  )
}
