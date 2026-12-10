import type { CSSProperties, ReactNode } from 'react'

import SpotlightCard from '@/components/reactbits/SpotlightCard'
import TiltedCard from '@/components/reactbits/TiltedCard'
import { cn } from '@/lib/utils'

type Glow = 'cyan' | 'amber' | 'both'

const glowShadow: Record<Glow, string> = {
  cyan: 'shadow-[-26px_18px_70px_-6px_rgba(8,145,178,0.85)]',
  amber: 'shadow-[26px_18px_70px_-6px_rgba(245,158,11,0.75)]',
  both: 'shadow-[-26px_14px_70px_-8px_rgba(8,145,178,0.8),26px_14px_70px_-8px_rgba(245,158,11,0.7)]',
}

/**
 * Tarjeta blanca alabastro que levita sobre el fondo oscuro.
 * TiltedCard (relieve 3D) + SpotlightCard (brillo bajo el cursor) de ReactBits.
 * `featured` añade el doble contorno luminoso cian/ámbar de la tarjeta central.
 */
export function FloatingCard({
  children,
  height,
  glow,
  featured = false,
  className,
  bodyClassName = 'p-8 md:p-10',
}: {
  children: ReactNode
  height: number
  glow: Glow
  featured?: boolean
  className?: string
  bodyClassName?: string
}) {
  return (
    <div className={cn('relative', featured && 'lg:-translate-y-2 lg:scale-[1.03]', className)}>
      {/* luz ambiental proyectada por la tarjeta */}
      <div className={cn('pointer-events-none absolute inset-3 rounded-2xl', glowShadow[glow])} aria-hidden="true" />

      {featured && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 translate-x-[10px] -translate-y-[10px] rotate-[2.4deg] rounded-[18px] border-[1.5px] border-amber-glow/90 shadow-[0_0_18px_rgba(245,158,11,0.45)]" />
          <div className="absolute inset-0 -translate-x-[13px] translate-y-[12px] rotate-[-0.5deg] rounded-[18px] border-[1.5px] border-cyan-400/90 shadow-[0_0_18px_rgba(34,211,238,0.45)]" />
        </div>
      )}

      <div className={cn(featured && 'lg:-rotate-[3deg]')}>
        <TiltedCard
          containerWidth="100%"
          containerHeight={height}
          imageWidth="100%"
          imageHeight={height}
          radius={16}
          rotateAmplitude={7}
          scaleOnHover={1.03}
          glare={0.22}
          shadow={0.35}
          flipOnClick={false}
          showTooltip={false}
          gyroscope={false}
          intro={false}
          style={{ '--tc-rim-color': 'rgba(9,9,11,0.06)' } as CSSProperties}
        >
          <SpotlightCard
            theme="light"
            spotlightColor="rgba(8,145,178,0.22)"
            spotlightSize={340}
            borderGlow={0.6}
            className={cn('h-full rounded-2xl text-carbon', bodyClassName)}
            style={
              {
                '--spotlight-card-surface': '#FAFAFA',
                '--spotlight-card-shadow': 'none',
                backgroundImage: featured
                  ? 'linear-gradient(135deg, #ececee 0%, #ffffff 42%, #e4e4e7 100%)'
                  : undefined,
              } as CSSProperties
            }
          >
            {children}
          </SpotlightCard>
        </TiltedCard>
      </div>
    </div>
  )
}
