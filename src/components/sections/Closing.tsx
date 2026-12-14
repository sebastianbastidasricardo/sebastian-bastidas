import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

import { DiagonalBeams } from '@/components/backgrounds/DiagonalBeams'
import { GlowCta } from '@/components/cards/GlowCta'
import { AvailabilityDot } from '@/components/layout/Navbar'
import { Reveal } from '@/components/motion/Reveal'
import { WordsIn } from '@/components/motion/WordsIn'
import { site } from '@/data/site'
import { useFx } from '@/hooks/use-fx'
import { cn } from '@/lib/utils'

const ScheduleDialog = lazy(() => import('@/components/sections/ScheduleDialog'))

export function Closing() {
  const fx = useFx()
  const [calOpen, setCalOpen] = useState(false)
  const [calReady, setCalReady] = useState(false)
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

  const copyButton = (
    <button
      type="button"
      onClick={copyEmail}
      className={cn(
        'inline-flex h-14 items-center gap-2 rounded-full border align-top px-7 text-[17px] transition-colors active:scale-[0.98]',
        copied
          ? 'border-cyan-400/50 text-cyan-200'
          : 'border-white/20 text-white/70 hover:border-white/40 hover:text-white',
      )}
      aria-live="polite"
    >
      {copied ? 'Email copied' : 'Copy email'}
      {copied ? <Check className="size-[18px]" strokeWidth={2} /> : <Copy className="size-[18px]" strokeWidth={1.5} />}
    </button>
  )

  return (
    <footer id="contact" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <DiagonalBeams intensity={3.4} />

      <div className="shell flex flex-1 flex-col items-center justify-center py-28 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.04em] text-white/60 backdrop-blur-md sm:text-[14px]">
          <AvailabilityDot />
          <span className="text-cyan-300">Available</span>
          <span className="text-white/35 max-sm:hidden">•</span>
          <span>
            Internship<span className="max-sm:hidden"> · SENA apprenticeship</span> (Jan 2027) <span className="text-white/35">•</span> Remote / Cali
          </span>
        </p>

        <h2 className="sr-only">Ready to contribute to your team.</h2>
        <div aria-hidden="true" className="mt-7 flex flex-col items-center">
          <WordsIn
            text="Ready to contribute"
            onView
            className="text-[clamp(3rem,7.6vw,6.5rem)] font-bold leading-[1] tracking-[-0.04em] text-white"
          />
          <WordsIn
            text="to your team."
            delay={0.3}
            onView
            className="font-serif text-[clamp(3.4rem,8.6vw,7.4rem)] leading-[1] tracking-[-0.01em] text-white"
          />
        </div>

        <Reveal delay={0.25} className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <GlowCta tint="cyan" onClick={() => { setCalReady(true); setCalOpen(true) }}>
            Schedule an interview
            <ArrowUpRight className="size-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
          </GlowCta>

          {fx ? (
            <div className="flex">
              <fx.ClickSpark sparkColor={['#22D3EE', '#F59E0B', '#FFFFFF']} sparkCount={12} sparkRadius={52} sparkSize={18} sparkWidth={2.5} duration={650} shape="streak" glow={0.9} className="rounded-full">
                {copyButton}
              </fx.ClickSpark>
            </div>
          ) : (
            copyButton
          )}
        </Reveal>
      </div>

      <div className="shell flex flex-col items-center gap-4 border-t border-white/10 py-7 text-[13px] uppercase tracking-[0.03em] text-white/80 md:grid md:grid-cols-3 md:text-[15px]">
        <span>{site.fullName}</span>
        <span className="text-white/55 md:text-center">© 2026</span>
        <nav aria-label="Footer links" className="flex items-center gap-6 text-white/70 md:justify-end">
          <a href={site.cv} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            <span><span className="max-sm:hidden">Download </span>CV (PDF)</span> <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
        </nav>
      </div>

      {calReady && (
        <Suspense fallback={null}>
          <ScheduleDialog open={calOpen} onOpenChange={setCalOpen} />
        </Suspense>
      )}
    </footer>
  )
}
