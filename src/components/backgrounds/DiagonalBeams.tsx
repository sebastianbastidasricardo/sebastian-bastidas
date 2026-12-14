import { useFx } from '@/hooks/use-fx'
import { cn } from '@/lib/utils'

const shared = {
  spread: 1.6,
  density: 3,
  sharpness: 0.75,
  speed: 1.2,
  falloff: 1.15,
  // Los haces son difusos: a más resolución se ven igual y cuestan el cuádruple
  maxDevicePixelRatio: 1,
} as const

const CYAN = { rayColor1: '#22D3EE', rayColor2: '#0891B2', blend: 0.55 } as const
const AMBER = { rayColor1: '#F59E0B', rayColor2: '#B45309', blend: 0.5 } as const

/**
 * Haces de luz diagonales: cian desde arriba-izquierda, ámbar desde abajo-derecha.
 * `flip` invierte los colores (ámbar arriba) para que coincidan con la luz del retrato.
 * Celular: dos imágenes livianas que se mecen con CSS. Escritorio: WebGL que sigue el cursor.
 */
export function DiagonalBeams({
  intensity = 3,
  flip = false,
  mouseInfluence = 0.25,
}: {
  intensity?: number
  flip?: boolean
  /** Cuánto se inclinan los haces hacia el cursor (0–1). */
  mouseInfluence?: number
}) {
  const fx = useFx()
  const name = flip ? 'hero' : 'close'
  const still = 'absolute -top-[6%] -left-[12%] h-[112%] w-[124%] max-w-none object-fill'
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        // al final de la página la luz nace desde el negro, sin un corte con la sección anterior
        !flip && '[mask-image:linear-gradient(to_bottom,transparent,#000_22%)]',
      )}
      aria-hidden="true"
    >
      <div className={cn('absolute inset-0 transition-opacity duration-1000', fx && 'opacity-0')}>
        <img src={`/images/fx/${name}-top.webp`} alt="" loading={flip ? 'eager' : 'lazy'} className={cn(still, 'beam-a origin-top-left')} />
        <img src={`/images/fx/${name}-bottom.webp`} alt="" loading={flip ? 'eager' : 'lazy'} className={cn(still, 'beam-b origin-bottom-right')} />
      </div>
      {fx && (
        <div className="animate-in fade-in absolute inset-0 duration-1000">
          <div className="absolute inset-0">
            <fx.SideRays origin="top-left" {...(flip ? AMBER : CYAN)} {...shared} intensity={intensity} mouseInfluence={mouseInfluence} />
          </div>
          <div className="absolute inset-0 mix-blend-screen">
            <fx.SideRays origin="bottom-right" {...(flip ? CYAN : AMBER)} {...shared} intensity={intensity} mouseInfluence={mouseInfluence} />
          </div>
        </div>
      )}
      {/* Celular: el grano va solo sobre la luz, nunca sobre la cara ni los textos */}
      <div className="grain-still absolute inset-0 fine:hidden" />
    </div>
  )
}
