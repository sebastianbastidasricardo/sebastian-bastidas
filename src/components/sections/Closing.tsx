import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

import { Horizon } from '@/components/backgrounds/Horizon'
import { SolidPill } from '@/components/cards/SolidPill'
import { AvailabilityDot } from '@/components/layout/Navbar'
import { Reveal } from '@/components/motion/Reveal'
import { WordsIn } from '@/components/motion/WordsIn'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

const ScheduleDialog = lazy(() => import('@/components/sections/ScheduleDialog'))

export function Closing() {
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

  return (
    <footer id="contact" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <Horizon />

      <div className="shell flex flex-1 flex-col items-center justify-center pt-28 pb-44 text-center md:pb-64">
        <p className="inline-flex items-center gap-2.5 text-[15px] text-white/70">
          <AvailabilityDot />
          <span className="font-medium text-white">Available</span> January 2027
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

        <Reveal delay={0.25} className="w-full">
          <p className="mx-auto mt-6 max-w-[300px] text-[16px] leading-[1.5] text-white/75 sm:max-w-none md:mt-7 md:text-[19px]">
            SENA apprenticeship or internship. Remote, hybrid or on-site in Cali.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row md:mt-10">
            <SolidPill onClick={() => { setCalReady(true); setCalOpen(true) }}>
              Schedule an interview
              <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
            </SolidPill>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className={cn(
                'inline-flex h-14 items-center justify-center gap-2 rounded-full border bg-ink/60 px-7 text-[17px] transition-colors duration-300 active:scale-[0.98]',
                copied ? 'border-cyan-400/50 text-cyan-200' : 'border-white/20 text-white hover:border-white/45',
              )}
            >
              {copied ? 'Email copied' : 'Copy email'}
              {copied ? <Check className="size-[18px]" strokeWidth={2} /> : <Copy className="size-[18px] text-white/60" strokeWidth={1.5} />}
            </button>
          </div>
        </Reveal>
      </div>

      <div className="shell flex flex-col items-center gap-4 py-7 text-[14px] text-white/75 md:grid md:grid-cols-3">
        <span>{site.fullName}</span>
        <span className="text-white/60 md:text-center">© 2026</span>
        <nav aria-label="Footer links" className="flex items-center gap-6 md:justify-end">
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
