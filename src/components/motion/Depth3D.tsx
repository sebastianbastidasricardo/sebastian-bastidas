import { useEffect, useRef, type ReactNode } from 'react'

import { useMediaQuery } from '@/hooks/use-media-query'

/** Inclinación máxima al entrar / al salir, en grados. Sutil: el contenido queda plano al centro. */
const ENTER_DEG = 9
const EXIT_DEG = 7
const ENTER_SCALE = 0.06
const EXIT_SCALE = 0.05
/** Eje de giro a esta distancia del borde visible: el borde se aleja, el resto lo acompaña. */
const PIVOT = '420px'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Transición 3D entre secciones guiada por el scroll (solo escritorio con mouse):
 * la sección entra inclinada hacia atrás y se endereza; al salir se dobla hacia adelante y se oscurece.
 * El scroll sigue siendo nativo. En celular no corre nada: es un <div> normal.
 */
export function Depth3D({ children, enter = true, exit = true }: { children: ReactNode; enter?: boolean; exit?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const shadeRef = useRef<HTMLDivElement>(null)
  const active = useMediaQuery('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

  useEffect(() => {
    const el = ref.current
    const shade = shadeRef.current
    if (!active || !el || !shade) return
    let raf = 0
    let top = 0
    let height = 0
    let vh = 0

    const draw = () => {
      raf = 0
      const y = window.scrollY
      // 0 → el borde superior asoma abajo; 1 → llega al 35% de la pantalla
      const a = enter ? 1 - clamp01((y - (top - vh)) / (vh * 0.65)) : 0
      // 0 → el borde inferior está al 65% de la pantalla; 1 → sale por arriba
      const b = exit ? clamp01((y - (top + height - vh * 0.65)) / (vh * 0.65)) : 0
      if (a === 0 && b === 0) {
        // plana: sin capa 3D, el texto queda nítido y la GPU descansa
        el.style.transform = ''
        el.style.willChange = ''
      } else {
        el.style.willChange = 'transform'
        el.style.transformOrigin = b > 0 ? `50% calc(100% - ${PIVOT})` : `50% ${PIVOT}`
        el.style.transform = `perspective(1400px) scale(${1 - a * ENTER_SCALE - b * EXIT_SCALE}) rotateX(${a * ENTER_DEG - b * EXIT_DEG}deg)`
      }
      shade.style.opacity = String(b * 0.55)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const measure = () => {
      top = el.offsetTop
      height = el.offsetHeight
      vh = window.innerHeight
      schedule()
    }

    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    measure()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      el.style.transform = ''
      el.style.willChange = ''
    }
  }, [active, enter, exit])

  return (
    <div ref={ref} className={active ? 'relative' : undefined}>
      {children}
      {active && (
        <div ref={shadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-50 bg-[#040608] opacity-0" />
      )}
    </div>
  )
}
