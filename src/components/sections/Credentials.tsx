import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { useRef, useState } from 'react'

import { InstitutionMark } from '@/components/brand/InstitutionMark'
import { Reveal } from '@/components/motion/Reveal'
import { credentials, type Credential } from '@/data/site'
import { cn } from '@/lib/utils'

/** Logos verticales: en la cinta del celular se reducen más para igualar el peso visual. */
const tallMark = new Set(['javeriana', 'unesco', 'sena', 'helsinki'])

export function Credentials() {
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
    <section id="credentials" aria-labelledby="credentials-title" className="relative isolate overflow-hidden py-24 md:py-32">
      {/* resplandor ámbar inferior, como en la referencia */}
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[30%] -z-10 h-[95%] w-[40%] rotate-[28deg] bg-[radial-gradient(closest-side,rgba(245,158,11,0.22),rgba(245,158,11,0.08)_55%,transparent)]"
        aria-hidden="true"
      />

      <div className="shell">
        <h2
          id="credentials-title"
          className="mb-8 pl-0 text-[13px] uppercase tracking-[0.34em] text-white/60 md:pl-[52px] md:text-[15px]"
        >
          <Reveal variant="heading">
            <span className="text-white/85">03</span> / Professional credentials &amp; academic background
          </Reveal>
        </h2>

        {/* Celular: los logos pasan solos. La segunda copia cierra el bucle y no se lee en voz alta. */}
        <div className="-mx-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] motion-reduce:overflow-x-auto md:hidden">
          <div className="marquee flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} aria-label="Institutions behind my credentials" className="flex shrink-0 items-center gap-14 pr-14">
                {credentials.map((c) => (
                  <li key={c.id} style={{ zoom: tallMark.has(c.id) ? 0.62 : 0.85 }} className="flex items-center text-white/85">
                    {c.verifyUrl ? (
                      <a href={c.verifyUrl} target="_blank" rel="noreferrer" tabIndex={copy === 1 ? -1 : undefined} aria-label={`${c.institution}: ${c.title}`}>
                        <InstitutionMark id={c.id} />
                      </a>
                    ) : (
                      <span role="img" aria-label={`${c.institution}: ${c.title} (in progress)`}>
                        <InstitutionMark id={c.id} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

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
        open && 'z-20',
        // líneas finas: verticales entre columnas, horizontal entre filas y en el borde superior
        col < 2 && 'lg:border-r',
        row === 0 && 'lg:border-b lg:border-t',
        index % 2 === 0 && 'max-lg:border-r',
        index < 4 && 'max-lg:border-b',
        index === 0 && 'lg:border-t-transparent',
      )}
    >
          <button
            type="button"
            onMouseEnter={onShow}
            onMouseLeave={onHide}
            onFocus={onShow}
            onBlur={onHide}
            onClick={onToggle}
            onKeyDown={(e) => e.key === 'Escape' && onHide()}
            aria-expanded={open}
            aria-label={`${c.institution}: view credential`}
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

        {open && (
        <div
          onMouseEnter={onShow}
          onMouseLeave={onHide}
          onFocus={onShow}
          onBlur={onHide}
          className="animate-in fade-in slide-in-from-top-1 absolute top-[calc(100%-70px)] left-4 z-20 w-[min(340px,calc(100%+40px))] duration-200 rounded-xl border border-amber-glow/40 bg-[#1b1e22]/80 p-4 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] ring-0 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <p className="flex-1 text-[17px] leading-snug text-white/90">
              {c.title} <span className="text-white/50">•</span> {c.year}
            </p>
            {!c.inProgress && (
              <BadgeCheck className="size-6 shrink-0 fill-cyan-glow text-ink" strokeWidth={2} aria-label="Credential earned" />
            )}
          </div>
          {c.inProgress ? (
            <span className="mt-4 inline-flex items-center gap-2 text-[15px] text-amber-glow">
              <span className="size-1.5 rounded-full bg-amber-glow" aria-hidden="true" /> In progress
            </span>
          ) : c.verifyUrl ? (
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[15px] text-white/70 transition-colors hover:text-white"
            >
              Verify credential <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </a>
          ) : (
            <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] text-white/40">
              Verify credential <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </span>
          )}
        </div>
        )}
    </li>
  )
}
