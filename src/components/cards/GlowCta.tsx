import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { useFx } from '@/hooks/use-fx'
import { cn } from '@/lib/utils'

type PillProps = {
  children: ReactNode
  tint?: 'glass' | 'cyan'
  stars?: 1 | 2
  href?: string
  className?: string
} & Omit<ComponentPropsWithoutRef<'button'>, 'color'>

/**
 * Botón con una luz cian de estela ámbar que recorre el borde.
 * Celular: gira con CSS. Escritorio: StarBorder, que además reacciona al cursor.
 */
export function GlowPill({ children, tint = 'glass', stars = 2, href, className, ...rest }: PillProps) {
  const fx = useFx()
  const Tag = (href ? 'a' : 'button') as 'button'
  const link = href ? ({ href } as object) : { type: 'button' as const }
  const surface = tint === 'cyan' ? 'rgba(8,145,178,0.16)' : 'rgba(255,255,255,0.06)'

  if (fx) {
    return (
      <fx.StarBorder
        as={href ? 'a' : 'button'}
        color="#22D3EE"
        trailColor="#F59E0B"
        stars={stars}
        duration={5}
        thickness={1.25}
        trailLength={0.45}
        glow={0.85}
        radius={28}
        hover="lap"
        backgroundColor={surface}
        textColor="#FFFFFF"
        borderColor="rgba(255,255,255,0.16)"
        className={className}
        {...link}
        {...rest}
      >
        {children}
      </fx.StarBorder>
    )
  }
  return (
    <Tag
      className={cn('relative isolate inline-flex items-center justify-center gap-2 rounded-[28px] border border-white/16 leading-tight text-white outline-offset-3 focus-visible:outline-2 focus-visible:outline-white/40', className)}
      style={{ backgroundColor: surface }}
      {...link}
      {...rest}
    >
      <span className="star-ring" aria-hidden="true" />
      {children}
    </Tag>
  )
}

/** CTA principal: en escritorio, además, se acerca un poco al cursor (Magnet). */
export function GlowCta({ className, ...rest }: PillProps) {
  const fx = useFx()
  const pill = (
    <GlowPill
      className={cn(
        'group h-14 px-7 text-[17px] font-normal shadow-[-14px_0_30px_-12px_rgba(8,145,178,0.55),14px_4px_30px_-10px_rgba(245,158,11,0.5)] fine:backdrop-blur-md',
        className,
      )}
      {...rest}
    />
  )
  if (!fx) return <div className="shrink-0">{pill}</div>
  return (
    <fx.Magnet padding={70} magnetStrength={4} maxOffset={10} wrapperClassName="shrink-0">
      {pill}
    </fx.Magnet>
  )
}
