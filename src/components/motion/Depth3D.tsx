import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { useMediaQuery } from '@/hooks/use-media-query'

/** Inclinación máxima al entrar / al salir, en grados. Sutil: el contenido queda plano al centro. */
const ENTER_DEG = 9
const EXIT_DEG = 7
const ENTER_SCALE = 0.06
const EXIT_SCALE = 0.05
/** Eje de giro a esta distancia del borde visible: el borde se aleja, el resto lo acompaña. */
const PIVOT = '420px'

/**
 * Transición 3D entre secciones guiada por el scroll (solo escritorio con mouse):
 * la sección entra inclinada hacia atrás y se endereza; al salir se dobla hacia adelante y se oscurece.
 * El scroll sigue siendo nativo: la animación solo acompaña la posición.
 */
export function Depth3D({ children, enter = true, exit = true }: { children: ReactNode; enter?: boolean; exit?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  const reduced = useReducedMotion()

  // 0 → el borde superior asoma abajo; 1 → el borde superior llega al 35% de la pantalla
  const { scrollYProgress: inP } = useScroll({ target: ref, offset: ['start end', 'start 35%'] })
  // 0 → el borde inferior está al 65% de la pantalla; 1 → el borde inferior sale por arriba
  const { scrollYProgress: outP } = useScroll({ target: ref, offset: ['end 65%', 'end start'] })

  const rotateX = useTransform(() => {
    const a = enter ? 1 - inP.get() : 0
    const b = exit ? outP.get() : 0
    return a * ENTER_DEG - b * EXIT_DEG
  })
  const scale = useTransform(() => 1 - (enter ? (1 - inP.get()) * ENTER_SCALE : 0) - (exit ? outP.get() * EXIT_SCALE : 0))
  const transformOrigin = useTransform(() =>
    exit && outP.get() > 0 ? `50% calc(100% - ${PIVOT})` : `50% ${PIVOT}`,
  )
  const shade = useTransform(() => (exit ? outP.get() * 0.55 : 0))

  // El contenedor existe siempre (useScroll necesita su ref); el 3D solo se aplica en escritorio
  if (!desktop || reduced) return <div ref={ref}>{children}</div>

  return (
    <motion.div
      ref={ref}
      className="relative will-change-transform"
      style={{ rotateX, scale, transformOrigin, transformPerspective: 1400 }}
    >
      {children}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-50 bg-[#040608]" style={{ opacity: shade }} />
    </motion.div>
  )
}
