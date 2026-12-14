import type { ComponentPropsWithoutRef } from 'react'

import { useFx } from '@/hooks/use-fx'
import { cn } from '@/lib/utils'

const surface = 'rgba(255,255,255,0.06)'

/**
 * CTA de la portada: una luz cian de estela ámbar recorre el borde.
 * Celular: gira con CSS. Escritorio: StarBorder, y además se acerca un poco al cursor (Magnet).
 */
export function GlowCta({ children, className, ...rest }: Omit<ComponentPropsWithoutRef<'button'>, 'color'>) {
  const fx = useFx()
  const shape = cn(
    'group h-14 px-7 text-[17px] font-normal shadow-[-14px_0_30px_-12px_rgba(8,145,178,0.55),14px_4px_30px_-10px_rgba(245,158,11,0.5)] fine:backdrop-blur-md',
    className,
  )

  if (!fx) {
    return (
      <div className="shrink-0">
        <button
          type="button"
          className={cn('relative isolate inline-flex items-center justify-center gap-2 rounded-[28px] border border-white/16 leading-tight text-white outline-offset-3 focus-visible:outline-2 focus-visible:outline-white/40', shape)}
          style={{ backgroundColor: surface }}
          {...rest}
        >
          <span className="star-ring" aria-hidden="true" />
          {children}
        </button>
      </div>
    )
  }
  return (
    <fx.Magnet padding={70} magnetStrength={4} maxOffset={10} wrapperClassName="shrink-0">
      <fx.StarBorder
        as="button"
        type="button"
        color="#22D3EE"
        trailColor="#F59E0B"
        stars={2}
        duration={5}
        thickness={1.25}
        trailLength={0.45}
        glow={0.85}
        radius={28}
        hover="lap"
        backgroundColor={surface}
        textColor="#FFFFFF"
        borderColor="rgba(255,255,255,0.16)"
        className={shape}
        {...rest}
      >
        {children}
      </fx.StarBorder>
    </fx.Magnet>
  )
}
