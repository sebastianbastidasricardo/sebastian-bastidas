import { useEffect, useRef } from 'react'

/**
 * Paralaje del retrato (solo escritorio): se desplaza unos px en contra del cursor
 * y baja un poco más lento que el texto al hacer scroll. Se detiene solo cuando llega a su lugar.
 */
export function usePortraitParallax(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!enabled || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let last = 0
    let x = 0
    let y = 0
    let goalX = 0
    let goalY = 0

    const frame = (now: number) => {
      raf = 0
      const ease = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 7)
      last = now
      x += (goalX - x) * ease
      y += (goalY - y) * ease
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(y + Math.min(window.scrollY, 1200) * 0.12).toFixed(2)}px, 0)`
      if (Math.abs(goalX - x) + Math.abs(goalY - y) > 0.02) raf = requestAnimationFrame(frame)
    }
    const wake = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.scrollY > window.innerHeight) return
      goalX = -((e.clientX / window.innerWidth) * 2 - 1) * 6
      goalY = -((e.clientY / window.innerHeight) * 2 - 1) * 4
      wake()
    }
    const onScroll = () => {
      if (window.scrollY <= window.innerHeight * 1.2) wake()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      el.style.transform = ''
    }
  }, [enabled])

  return ref
}
