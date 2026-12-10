import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'

import { site } from '@/data/site'
import { cn } from '@/lib/utils'

export function AvailabilityDot() {
  return (
    <span className="relative inline-flex size-2.5" aria-hidden="true">
      <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/50 [animation-duration:2.4s]" />
      <span className="relative size-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.6)]" />
    </span>
  )
}

const linkClass =
  'text-[13px] uppercase tracking-[0.06em] text-white/70 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  // El nombre completo solo aparece cuando el nombre grande del hero ya pasó por debajo del menú
  const [showName, setShowName] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const target = document.getElementById('hero-name')
    if (!target) {
      setShowName(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => setShowName(!entry.isIntersecting && entry.boundingClientRect.top < 74),
      { rootMargin: '-74px 0px 0px 0px' },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter] duration-500',
        scrolled ? 'bg-ink/90 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <nav
        aria-label="Principal"
        className={cn(
          'shell grid h-[74px] grid-cols-[1fr_auto] items-center border-b transition-colors duration-500 md:grid-cols-3',
          // En móvil la línea aparece al bajar (arriba competía con la del título); en escritorio siempre, como la referencia
          scrolled ? 'border-white/10' : 'border-transparent lg:border-white/10',
        )}
      >
        <a href="#inicio" aria-label={`${site.fullName} — ir al inicio`} className="grid w-fit items-center text-white">
          {/* Monograma arriba del todo */}
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 place-items-center rounded-full border border-white/20 bg-white/[0.04] text-[12px] font-semibold tracking-[0.04em] transition-[opacity,transform,filter] duration-500 [grid-area:1/1]',
              showName ? 'pointer-events-none scale-90 opacity-0 blur-[4px]' : 'opacity-100',
            )}
          >
            SB
          </span>
          {/* Nombre completo al bajar */}
          <span
            aria-hidden="true"
            className={cn(
              'text-[14px] font-medium tracking-[0.02em] whitespace-nowrap uppercase transition-[opacity,transform,filter] duration-500 [grid-area:1/1]',
              showName ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1.5 opacity-0 blur-[4px]',
            )}
          >
            {site.name}
          </span>
        </a>

        <p className="hidden items-center justify-center gap-2.5 text-[15px] text-white/60 lg:flex">
          <AvailabilityDot />
          Disponible <span className="text-white/40">•</span> {site.availability}
        </p>

        <div className="flex items-center justify-end gap-5 md:gap-8">
          <a href={site.cv} target="_blank" rel="noreferrer" className={cn(linkClass, 'inline-flex items-center gap-1 whitespace-nowrap')}>
            CV (PDF) <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className={cn(linkClass, 'hidden sm:inline')}>
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={cn(linkClass, 'hidden sm:inline')}>
            LinkedIn
          </a>
        </div>
      </nav>
    </header>
  )
}
