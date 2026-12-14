import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

import { SolidPillLink } from '@/components/cards/SolidPill'
import { SectionTitle } from '@/components/layout/SectionTitle'
import { Reveal } from '@/components/motion/Reveal'
import { site } from '@/data/site'
import { revealOnce } from '@/lib/in-view'
import { cn } from '@/lib/utils'

type Milestone = { when: string; title: string; body: string; project?: string }

/** La trayectoria en cuatro hitos; cada proyecto lleva a su tarjeta y el último invita a hablar. */
const milestones: Milestone[] = [
  { when: '2025 – 2026', title: 'SATA', body: 'I learned IoT and LoRaWAN to warn growers about botrytis risk.', project: 'sata' },
  { when: '2026', title: 'Cali Youth Platform', body: "My AI agents do 50% of the team's research.", project: 'juventudes' },
  { when: '2026', title: 'AI Agents with Forja', body: 'They sell on WhatsApp, Instagram and Facebook.', project: 'forja' },
  { when: 'Jan 2027', title: 'Your team?', body: 'I want an internship where I can grow with experienced people.' },
]

const ENGLISH = 'English C1'
const workStyle = ['Scrum', 'Git', 'Code review', ENGLISH]

// Escritorio: cada tramo tarda SEG s en trazarse y el hito siguiente aparece al llegar
const SEG = 0.55

/** Lleva a la tarjeta del proyecto (escritorio) o a la sección (celular, donde las tarjetas se apilan). */
function goTo(e: MouseEvent, id: string) {
  e.preventDefault()
  const card = window.matchMedia('(min-width: 768px)').matches ? document.getElementById(`project-${id}`) : null
  const target = card ?? document.getElementById(id === 'contact' ? id : 'projects')
  target?.scrollIntoView({ block: card ? 'center' : 'start' })
}

/** Tramo fino entre un hito y el siguiente: se traza al entrar en pantalla. */
function Segment({ toNext }: { toNext: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-2 left-[3px] h-[calc(100%+36px)] w-px bg-white/12 lg:top-[3px] lg:left-0 lg:h-px lg:w-[calc(100%+20px)]"
    >
      <span
        className={cn(
          'step-line absolute inset-0 bg-white/30',
          toNext && 'bg-transparent bg-linear-to-b from-white/30 to-cyan-300 lg:bg-linear-to-r',
        )}
      />
    </span>
  )
}

/** Cada hito se enciende cuando entra en pantalla (en escritorio, uno tras otro). */
function Step({ i, children }: { i: number; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null)
  useEffect(() => (ref.current ? revealOnce(ref.current, { amount: 0.5 }) : undefined), [])
  return (
    <li
      ref={ref}
      className="relative pl-7 lg:pt-9 lg:pr-4 lg:pl-0 lg:[--d:var(--step-d)]"
      style={{ '--step-d': `${0.2 + i * SEG}s`, '--line-d': `${0.2 + i * SEG}s` } as CSSProperties}
    >
      {children}
    </li>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip py-24 md:py-28">
      <div className="shell">
        <SectionTitle id="about-title" index="02">
          About me
        </SectionTitle>

        <Reveal variant="heading">
          <p className="mt-6 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.14] font-medium tracking-[-0.03em] text-white md:mt-10 lg:max-w-[1120px]">
            <span className="font-serif text-[1.1em] font-normal tracking-[-0.01em]">Software Analysis and Development</span> student at SENA,
            in Cali, Colombia. <span className="text-white/55">I learn by solving real problems.</span>
          </p>
        </Reveal>

        <ol aria-label="My path" className="relative mt-12 grid gap-9 md:mt-20 lg:grid-cols-4 lg:gap-5">
          {milestones.map((m, i) => {
            const last = i === milestones.length - 1
            const content = (
              <div className="step-text">
                <p className="text-[14px] text-white/60">{m.when}</p>
                <h3 className="mt-2 flex items-center gap-2 text-[21px] font-semibold tracking-[-0.02em] text-white md:text-[22px]">
                  {m.title}
                  {!last && (
                    <ArrowDown
                      className="size-4 text-white/40 transition-[color,transform] duration-300 group-hover:translate-y-0.5 group-hover:text-white"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </h3>
                <p className="mt-2 max-w-[34ch] text-[16px] leading-[1.55] text-white/75">{m.body}</p>
              </div>
            )

            return (
              <Step key={m.title} i={i}>
                {!last && <Segment toNext={i === milestones.length - 2} />}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-[7px] left-0 size-[7px] rounded-full lg:top-0',
                    last ? 'bg-cyan-300 shadow-[0_0_18px_3px_rgba(34,211,238,0.6)]' : 'bg-amber-400',
                  )}
                />
                {last ? (
                  <>
                    {content}
                    <SolidPillLink href="#contact" onClick={(e) => goTo(e, 'contact')} className="mt-5">
                      Let's talk <ArrowUpRight className="size-4" aria-hidden="true" />
                    </SolidPillLink>
                  </>
                ) : (
                  <a
                    href="#projects"
                    onClick={(e) => goTo(e, m.project!)}
                    className="group block rounded-md outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/50"
                  >
                    {content}
                  </a>
                )}
              </Step>
            )
          })}
        </ol>

        <Reveal variant="heading">
          <ul aria-label="How I work" className="mt-12 flex flex-wrap gap-2 md:mt-20 md:gap-2.5">
            {workStyle.map((w) => (
              <li
                key={w}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75 md:px-4 md:py-2 md:text-[14px]"
              >
                {w === ENGLISH ? (
                  <a
                    href={site.englishCert}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="English C1: view EF SET certificate"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    {w} <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </a>
                ) : (
                  w
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
