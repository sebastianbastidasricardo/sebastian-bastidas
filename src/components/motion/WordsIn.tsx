import { useEffect, useRef, type CSSProperties } from 'react'

import { revealOnce } from '@/lib/in-view'
import { cn } from '@/lib/utils'

/** Texto grande que entra palabra por palabra. Es CSS puro: arranca antes de que cargue el JavaScript. */
export function WordsIn({
  text,
  delay = 0,
  step = 0.09,
  onView = false,
  className,
}: {
  text: string
  /** Segundos antes de la primera palabra. */
  delay?: number
  step?: number
  /** Espera a que el texto entre en pantalla. */
  onView?: boolean
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => (onView && ref.current ? revealOnce(ref.current) : undefined), [onView])
  return (
    <span ref={ref} className={cn('block', onView && 'words-wait', className)}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span className="word" style={{ '--d': `${delay + i * step}s` } as CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </span>
  )
}
