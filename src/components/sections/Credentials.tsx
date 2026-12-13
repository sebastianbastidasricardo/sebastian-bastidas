import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { lazy, Suspense, useRef, useState } from 'react'

import { InstitutionMark } from '@/components/brand/InstitutionMark'
import { Reveal } from '@/components/motion/Reveal'
import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover'
import { credentials, type Credential } from '@/data/site'
import { useMediaQuery } from '@/hooks/use-media-query'
import { cn } from '@/lib/utils'

// Solo se usa en móvil: se descarga aparte y solo allí
const LogoLoop = lazy(() => import('@/components/reactbits/LogoLoop'))

export function Credentials() {
  const mobile = useMediaQuery('(max-width: 767px)')
  const [openId, setOpenId] = useState<string | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  const show = (id: string) => {
    window.clearTimeout(closeTimer.current)
    setOpenId(id)
  }
  const hide = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenId(null), 140)
  }

  return (
    <section id="credenciales" aria-labelledby="credenciales-title" className="relative isolate overflow-hidden py-24 md:py-32">
      {/* resplandor ámbar inferior, como en la referencia */}
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[30%] -z-10 h-[70%] w-[22%] rotate-[28deg] rounded-full bg-amber-glow/25 blur-[90px]"
        aria-hidden="true"
      />

      <div className="shell">
        <h2
          id="credenciales-title"
          className="mb-8 pl-0 text-[13px] uppercase tracking-[0.34em] text-white/60 md:pl-[52px] md:text-[15px]"
        >
          <Reveal variant="heading">
            <span className="text-white/85">03</span> / Credenciales profesionales &amp; respaldo académico
          </Reveal>
        </h2>

        {/* Móvil: carrusel continuo de logos */}
        {mobile && (
        <div className="-mx-6 min-h-[76px] md:hidden">
          <Suspense fallback={null}>
          <LogoLoop
            logos={credentials.map((c) => ({
              node: <InstitutionMark id={c.id} />,
              title: c.title,
              href: c.verifyUrl || undefined,
              ariaLabel: `${c.institution}: ${c.title}`,
            }))}
            speed={42}
            logoHeight={76}
            gap={56}
            fadeOut
            fadeOutColor="#040608"
            ariaLabel="Instituciones que respaldan mis credenciales"
          />
          </Suspense>
        </div>
        )}

        <Reveal className="hidden md:block">
        <ul className="grid grid-cols-2 md:ml-[52px] lg:grid-cols-3">
          {credentials.map((c, i) => (
            <CredentialCell
              key={c.id}
              credential={c}
              index={i}
              open={openId === c.id}
              onShow={() => show(c.id)}
              onHide={hide}
              onToggle={() => setOpenId((cur) => (cur === c.id ? null : c.id))}
            />
          ))}
        </ul>
        </Reveal>
      </div>
    </section>
  )
}

function CredentialCell({
  credential: c,
  index,
  open,
  onShow,
  onHide,
  onToggle,
}: {
  credential: Credential
  index: number
  open: boolean
  onShow: () => void
  onHide: () => void
  onToggle: () => void
}) {
  const col = index % 3
  const row = Math.floor(index / 3)

  return (
    <li
      className={cn(
        'relative border-white/10',
        // líneas finas: verticales entre columnas, horizontal entre filas y en el borde superior
        col < 2 && 'lg:border-r',
        row === 0 && 'lg:border-b lg:border-t',
        index % 2 === 0 && 'max-lg:border-r',
        index < 4 && 'max-lg:border-b',
        index === 0 && 'lg:border-t-transparent',
      )}
    >
      <Popover open={open} onOpenChange={(o) => (o ? onShow() : onHide())}>
        <PopoverAnchor asChild>
          <button
            type="button"
            onMouseEnter={onShow}
            onMouseLeave={onHide}
            onFocus={onShow}
            onBlur={onHide}
            onClick={onToggle}
            aria-expanded={open}
            aria-label={`${c.institution}: ver credencial`}
            className="group relative grid h-[180px] w-full place-items-center px-6 text-white outline-none sm:h-[214px]"
          >
            {/* tarjeta glass que aparece en hover */}
            <span
              className={cn(
                'glow-border absolute inset-1 rounded-2xl bg-white/[0.06] opacity-0 shadow-[-10px_-6px_40px_-14px_rgba(8,145,178,0.7),10px_10px_40px_-14px_rgba(245,158,11,0.6)] backdrop-blur-sm transition-opacity duration-300',
                open && 'opacity-100',
              )}
              aria-hidden="true"
            />
            <span
              className={cn(
                'relative origin-center scale-[0.72] opacity-70 transition-[opacity,transform] duration-300 sm:scale-90 lg:scale-100',
                open && 'opacity-100',
              )}
            >
              <InstitutionMark id={c.id} />
            </span>
          </button>
        </PopoverAnchor>

        <PopoverContent
          side="bottom"
          align="start"
          sideOffset={-70}
          alignOffset={16}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onMouseEnter={onShow}
          onMouseLeave={onHide}
          className="w-[340px] gap-0 rounded-xl border border-amber-glow/40 bg-[#1b1e22]/80 p-4 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] ring-0 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <p className="flex-1 text-[17px] leading-snug text-white/90">
              {c.title} <span className="text-white/50">•</span> {c.year}
            </p>
            {!c.inProgress && (
              <BadgeCheck className="size-6 shrink-0 fill-cyan-glow text-ink" strokeWidth={2} aria-label="Credencial obtenida" />
            )}
          </div>
          {c.inProgress ? (
            <span className="mt-4 inline-flex items-center gap-2 text-[15px] text-amber-glow">
              <span className="size-1.5 rounded-full bg-amber-glow" aria-hidden="true" /> En curso
            </span>
          ) : c.verifyUrl ? (
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[15px] text-white/70 transition-colors hover:text-white"
            >
              Verificar credencial <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </a>
          ) : (
            <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] text-white/40">
              Verificar credencial <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </span>
          )}
        </PopoverContent>
      </Popover>
    </li>
  )
}
