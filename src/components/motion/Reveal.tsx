import { lazy, Suspense, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

// GSAP + ScrollTrigger (~60 KB gz) viajan en un archivo aparte: no frenan el primer pintado del hero.
const AnimatedContent = lazy(() => import('@/components/reactbits/AnimatedContent'))

/**
 * Entrada al hacer scroll con la misma curva en todo el sitio.
 * heading: sube poco y se enfoca (blur → nítido). block: sube más y crece un poco.
 */
export function Reveal({
  children,
  delay = 0,
  variant = 'block',
  className,
}: {
  children: ReactNode
  delay?: number
  variant?: 'heading' | 'block'
  className?: string
}) {
  const preset =
    variant === 'heading'
      ? { distance: 28, blur: 8, duration: 0.9 }
      : { distance: 70, scale: 0.96, duration: 1.05 }
  return (
    // Mientras llega GSAP ocupa el mismo espacio (sin saltos de diseño), oculto como AnimatedContent.
    <Suspense fallback={<div className={cn('invisible', className)}>{children}</div>}>
      <AnimatedContent {...preset} delay={delay} threshold={0.12} ease="power3.out" className={className}>
        {children}
      </AnimatedContent>
    </Suspense>
  )
}
