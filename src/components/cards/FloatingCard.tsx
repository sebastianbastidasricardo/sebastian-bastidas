import type { CSSProperties, ReactNode } from 'react'

import { useFx } from '@/hooks/use-fx'
import { cn } from '@/lib/utils'

const body = 'p-8 md:p-10'

/**
 * Tarjeta blanca alabastro sobre el fondo oscuro.
 * Escritorio: TiltedCard (relieve 3D) + SpotlightCard (brillo bajo el cursor) de ReactBits. Celular: tarjeta quieta.
 */
export function FloatingCard({ children, height }: { children: ReactNode; height: number }) {
  const fx = useFx()
  if (!fx) {
    return (
      <div
        // la sombra hacia arriba separa las tarjetas cuando se apilan en celular
        // en pantallas medianas táctiles crece con el texto, para que nada quede cortado
        className={cn(
          'relative h-(--h) overflow-hidden rounded-[20px] bg-alabaster text-carbon shadow-[0_-10px_34px_-6px_rgba(0,0,0,0.35)]',
          'md:flex md:h-full md:min-h-(--h) md:flex-col md:[&>article]:h-auto md:[&>article]:flex-1 md:[&>article>button]:pt-7 phone-desktop:p-8',
          body,
        )}
        style={{ '--h': `${height}px` } as CSSProperties}
      >
        {children}
      </div>
    )
  }
  return (
    <fx.TiltedCard
      containerWidth="100%"
      containerHeight={height}
      imageWidth="100%"
      imageHeight={height}
      radius={20}
      rotateAmplitude={5}
      scaleOnHover={1.02}
      glare={0.16}
      shadow={0.35}
      flipOnClick={false}
      showTooltip={false}
      gyroscope={false}
      intro={false}
      style={{ '--tc-rim-color': 'rgba(9,9,11,0.06)' } as CSSProperties}
    >
      <fx.SpotlightCard
        theme="light"
        spotlightColor="rgba(8,145,178,0.16)"
        spotlightSize={340}
        borderGlow={0.4}
        className={cn('h-full rounded-[20px] text-carbon', body)}
        style={{ '--spotlight-card-surface': '#FAFAFA', '--spotlight-card-shadow': 'none' } as CSSProperties}
      >
        {children}
      </fx.SpotlightCard>
    </fx.TiltedCard>
  )
}
