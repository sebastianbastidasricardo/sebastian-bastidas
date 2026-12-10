import { useEffect } from 'react'
import { useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * Paralaje del retrato (solo escritorio): se desplaza unos px en contra del cursor
 * y baja un poco más lento que el texto al hacer scroll. Da profundidad sin otra capa.
 */
export function usePortraitParallax(enabled: boolean) {
  const reduce = useReducedMotion()
  const active = enabled && !reduce
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 })
  const { scrollY } = useScroll()

  useEffect(() => {
    if (!active) {
      mx.set(0)
      my.set(0)
      return
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mx.set(-((e.clientX / window.innerWidth) * 2 - 1) * 6)
      my.set(-((e.clientY / window.innerHeight) * 2 - 1) * 4)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [active, mx, my])

  const y = useTransform(() => sy.get() + (active ? Math.min(scrollY.get(), 1200) * 0.12 : 0))
  return { x: sx, y }
}
