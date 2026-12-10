import SideRays from '@/components/reactbits/SideRays'
import { useLiteMotion } from '@/hooks/use-lite-motion'

const shared = {
  spread: 1.6,
  density: 3,
  sharpness: 0.75,
  speed: 1.2,
  falloff: 1.15,
  mouseInfluence: 0.25,
} as const

const CYAN = { rayColor1: '#22D3EE', rayColor2: '#0891B2', blend: 0.55 } as const
const AMBER = { rayColor1: '#F59E0B', rayColor2: '#B45309', blend: 0.5 } as const

/**
 * Haces de luz diagonales: cian desde arriba-izquierda, ámbar desde abajo-derecha.
 * `flip` invierte los colores (ámbar arriba) para que coincidan con la luz del retrato.
 */
export function DiagonalBeams({
  intensity = 3,
  flip = false,
  mouseInfluence = shared.mouseInfluence,
}: {
  intensity?: number
  flip?: boolean
  /** Cuánto se inclinan los haces hacia el cursor (0–1). */
  mouseInfluence?: number
}) {
  const top = flip ? AMBER : CYAN
  const bottom = flip ? CYAN : AMBER
  const lite = useLiteMotion()
  const perf = { maxDevicePixelRatio: lite ? 1 : 2, followMouse: !lite, mouseInfluence }
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="absolute inset-0">
        <SideRays origin="top-left" {...top} intensity={intensity} {...shared} {...perf} />
      </div>
      <div className="absolute inset-0 mix-blend-screen">
        <SideRays origin="bottom-right" {...bottom} intensity={intensity} {...shared} {...perf} />
      </div>
    </div>
  )
}
