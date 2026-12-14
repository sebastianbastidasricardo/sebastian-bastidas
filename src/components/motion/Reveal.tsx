import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

import { revealOnce } from '@/lib/in-view'
import { cn } from '@/lib/utils'

/**
 * Entrada al hacer scroll con la misma curva en todo el sitio (clases .reveal en index.css).
 * heading: sube poco y, en escritorio, se enfoca. block: sube más y crece un poco.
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
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? revealOnce(ref.current) : undefined), [])
  return (
    <div
      ref={ref}
      className={cn('reveal', variant === 'heading' && 'reveal-heading', className)}
      style={{ '--d': `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  )
}
