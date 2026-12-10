import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

import { DiagonalBeams } from '@/components/backgrounds/DiagonalBeams'
import { GlowCta } from '@/components/cards/GlowCta'
import ClickSpark from '@/components/reactbits/ClickSpark'
import { AvailabilityDot } from '@/components/layout/Navbar'
import BlurText from '@/components/reactbits/BlurText'
import { Reveal } from '@/components/motion/Reveal'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

const Cal = lazy(() => import('@calcom/embed-react'))

export function Closing() {
  const [calOpen, setCalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      window.location.href = `mailto:${site.email}`
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <footer id="contacto" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <DiagonalBeams intensity={3.4} />

      <div className="shell flex flex-1 flex-col items-center justify-center py-28 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.04em] text-white/60 backdrop-blur-md sm:text-[14px]">
          <AvailabilityDot />
          <span className="text-cyan-300">Disponible</span>
          <span className="text-white/35">•</span> Contrato de aprendizaje SENA (Ene 2027)
          <span className="text-white/35">•</span> Remoto / Cali
        </p>

        <h2 className="sr-only">Listo para aportar en tu equipo.</h2>
        <div aria-hidden="true" className="mt-7 flex flex-col items-center">
          <BlurText
            text="Listo para aportar"
            delay={110}
            className="justify-center text-[clamp(3rem,7.6vw,6.5rem)] font-bold leading-[1] tracking-[-0.04em] text-white"
          />
          <BlurText
            text="en tu equipo."
            delay={140}
            className="justify-center font-serif text-[clamp(3.4rem,8.6vw,7.4rem)] leading-[1] tracking-[-0.01em] text-white"
          />
        </div>

        <Reveal delay={0.25} className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <GlowCta tint="cyan" onClick={() => setCalOpen(true)}>
            Agendar entrevista
            <ArrowUpRight className="size-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
          </GlowCta>

          <div className="inline-block">
          <ClickSpark sparkColor={['#22D3EE', '#F59E0B', '#FFFFFF']} sparkCount={12} sparkRadius={52} sparkSize={18} sparkWidth={2.5} duration={650} shape="streak" glow={0.9} className="rounded-full">
          <button
            type="button"
            onClick={copyEmail}
            className={cn(
              'inline-flex h-14 items-center gap-2 rounded-full border px-7 text-[17px] transition-colors active:scale-[0.98]',
              copied
                ? 'border-cyan-400/50 text-cyan-200'
                : 'border-white/20 text-white/70 hover:border-white/40 hover:text-white',
            )}
            aria-live="polite"
          >
            {copied ? 'Correo copiado' : 'Copiar correo'}
            {copied ? <Check className="size-[18px]" strokeWidth={2} /> : <Copy className="size-[18px]" strokeWidth={1.5} />}
          </button>
          </ClickSpark>
          </div>
        </Reveal>
      </div>

      <div className="shell flex flex-col items-center gap-4 border-t border-white/10 py-7 text-[13px] uppercase tracking-[0.03em] text-white/80 md:grid md:grid-cols-3 md:text-[15px]">
        <span>{site.fullName}</span>
        <span className="text-white/55 md:text-center">© 2026</span>
        <nav aria-label="Enlaces del pie" className="flex items-center gap-6 text-white/70 md:justify-end">
          <a href={site.cv} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            Descargar CV (PDF) <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
        </nav>
      </div>

      <Dialog open={calOpen} onOpenChange={setCalOpen}>
        <DialogContent className="max-h-[90svh] w-[min(960px,calc(100%-2rem))] max-w-none overflow-hidden border border-white/10 bg-[#070a0d]/95 p-0 text-white backdrop-blur-2xl sm:max-w-none">
          <DialogHeader className="border-b border-white/10 px-6 py-5">
            <DialogTitle className="text-[17px] font-medium">Agendar entrevista</DialogTitle>
            <DialogDescription className="text-white/50">
              Elige el horario que mejor te funcione. Recibirás la invitación en tu correo.
            </DialogDescription>
          </DialogHeader>
          {site.calLink ? (
            <div className="h-[70svh] overflow-auto">
              <Suspense fallback={<p className="p-10 text-center text-white/50">Cargando agenda…</p>}>
              <Cal
                calLink={site.calLink}
                style={{ width: '100%', height: '100%', overflow: 'auto' }}
                config={{ theme: 'dark', layout: 'month_view' }}
              />
              </Suspense>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 px-6 py-14 text-center">
              <p className="max-w-sm text-white/70">
                La agenda en línea estará disponible muy pronto. Mientras tanto, escríbeme y coordinamos la entrevista.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent('Entrevista — Contrato de Aprendizaje SENA')}`}
                className="glow-border inline-flex h-12 items-center gap-2 rounded-full bg-white/[0.06] px-6 text-white"
              >
                <Mail className="size-4" strokeWidth={1.75} /> {site.email}
              </a>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </footer>
  )
}
