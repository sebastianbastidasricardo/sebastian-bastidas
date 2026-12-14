import type { InstitutionId } from '@/data/site'
import { cn } from '@/lib/utils'

/**
 * Logos oficiales en blanco (public/logos/<id>.webp, al doble de su tamaño en pantalla).
 * Cada alto está ajustado a ojo para que todos pesen visualmente lo mismo.
 */
const logos: Record<InstitutionId, { width: number; height: number; className: string }> = {
  microsoft: { width: 410, height: 88, className: 'h-[30px] md:h-11' },
  javeriana: { width: 219, height: 288, className: 'h-[104px] md:h-36' },
  unesco: { width: 270, height: 208, className: 'h-[70px] md:h-[104px]' },
  worldquant: { width: 430, height: 144, className: 'h-[52px] md:h-[72px]' },
  helsinki: { width: 308, height: 244, className: 'h-[88px] md:h-[122px]' },
  sena: { width: 230, height: 224, className: 'h-[76px] md:h-28' },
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
      className={cn('w-auto max-w-none', className)}
    />
  )
}
