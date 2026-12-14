import { ArrowDown, ArrowUpRight, Hammer, Handshake, Sprout, UsersRound, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

import { GlowPill } from '@/components/cards/GlowCta'
import { Reveal } from '@/components/motion/Reveal'
import { site } from '@/data/site'
import { useFx } from '@/hooks/use-fx'
import { revealOnce } from '@/lib/in-view'
import { cn } from '@/lib/utils'

type Milestone = { when: string; title: string; body: string; icon: LucideIcon; project?: string }

/** La trayectoria en cuatro hitos; cada proyecto lleva a su tarjeta y el último invita a hablar. */
const milestones: Milestone[] = [
  { when: '2025 – 2026', title: 'SATA', body: 'I learned IoT and LoRaWAN to warn growers about botrytis risk.', icon: Sprout, project: 'sata' },
  { when: '2026', title: 'Juventudes Cali', body: "My agents do 50% of the team's research.", icon: UsersRound, project: 'juventudes' },
  { when: '2026', title: 'AI Agents with Forja', body: 'They sell on WhatsApp, Instagram and Facebook.', icon: Hammer, project: 'forja' },
  { when: 'Jan 2027', title: 'Your team?', body: 'I want an internship where I can grow with experienced people.', icon: Handshake },
]

const ENGLISH = 'English C1'
const workStyle = ['Scrum', 'Git', 'Code review', ENGLISH]

const AMBER = '#F59E0B'
const CYAN = '#22D3EE'

// Escritorio: cada tramo tarda SEG s en trazarse y el nodo siguiente se enciende al llegar
const SEG = 0.55

/** Lleva a la tarjeta del proyecto (escritorio) o a la sección (celular, donde las tarjetas se apilan). */
function goTo(e: MouseEvent, id: string) {
  e.preventDefault()
  const card = window.matchMedia('(min-width: 768px)').matches ? document.getElementById(`project-${id}`) : null
  const target = card ?? document.getElementById(id === 'contact' ? id : 'projects')
  target?.scrollIntoView({ block: card ? 'center' : 'start' })
}

/** Tramo de línea entre un nodo y el siguiente: se traza y (escritorio) lleva un pulso de luz en bucle. */
function Segment({ i }: { i: number }) {
  const toNext = i === milestones.length - 2
  const glow = toNext ? CYAN : AMBER
  return (
    <span
      aria-hidden="true"
      className="absolute top-[52px] left-[21.5px] h-[calc(100%-32px)] w-px bg-white/10 lg:top-[21.5px] lg:left-[52px] lg:h-px lg:w-[calc(100%-20px)]"
    >
      <span
        className={cn(
          'step-line absolute inset-0 bg-amber-glow',
          toNext && 'bg-transparent bg-linear-to-b from-amber-glow to-cyan-400 lg:bg-linear-to-r',
        )}
      />
      <span className="step-pulse absolute inset-0 hidden fine:lg:block" style={{ '--pulse-d': `${2.4 + i * 1.5}s` } as CSSProperties}>
        <span
          className="absolute -top-[2px] -left-14 h-[5px] w-14 rounded-full"
          style={{
            background: `linear-gradient(to right, transparent, ${toNext ? CYAN : '#FDE68A'})`,
            boxShadow: `0 0 12px 2px ${glow}`,
          }}
        />
      </span>
    </span>
  )
}

/** Cada hito se enciende cuando entra en pantalla (en escritorio, uno tras otro). */
function Step({ i, color, children }: { i: number; color: string; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null)
  useEffect(() => (ref.current ? revealOnce(ref.current, { amount: 0.5 }) : undefined), [])
  return (
    <li
      ref={ref}
      className="relative pl-16 lg:pt-16 lg:pl-0 lg:[--d:var(--step-d)]"
      style={{ '--c': color, '--step-d': `${0.2 + i * SEG}s`, '--line-d': `${0.2 + i * SEG}s` } as CSSProperties}
    >
      {children}
    </li>
  )
}

export function About() {
  const fx = useFx()

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate scroll-mt-20 overflow-clip">
      <div className="border-b border-white/10">
        <h2 id="about-title" className="shell py-7 text-[13px] tracking-[0.24em] text-white/60 uppercase md:text-[17px]">
          <Reveal variant="heading">
            <span className="text-white/85">02</span> / About me
          </Reveal>
        </h2>
      </div>

      {/* Escritorio: cuadrícula tenue que se ilumina bajo el cursor (textura sin contenido extra) */}
      {fx && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[78px] bottom-0 -z-10 hidden [mask-image:radial-gradient(ellipse_70%_70%_at_55%_60%,#000_30%,transparent_100%)] lg:block"
          aria-hidden="true"
        >
          <fx.CursorGrid
            cellSize={54}
            color={CYAN}
            gridColor="#FFFFFF"
            gridOpacity={0.05}
            fillOpacity={0.08}
            maxOpacity={0.7}
            radius={180}
            spotlight={0.4}
            ambient={0.3}
            cellRadius={5}
            cellGap={2}
            fadeDuration={900}
            edgeFade={0.15}
          />
        </div>
      )}

      <div className="shell py-10 md:py-24 lg:pl-[52px]">
        <Reveal variant="heading">
          <p className="text-[clamp(1.3rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.02em] text-white lg:max-w-[1100px]">
            <span className="font-serif text-[1.1em] tracking-[-0.01em]">Software Analysis and Development</span> student at SENA,
            in Cali, Colombia. <span className="text-white/60">I learn by solving real problems.</span>
          </p>
        </Reveal>

        <ol aria-label="My path" className="relative mt-8 grid gap-7 md:mt-16 lg:grid-cols-4 lg:gap-10">
          {milestones.map((m, i) => {
            const last = i === milestones.length - 1
            const color = last ? CYAN : AMBER
            const Icon = m.icon

            const content = (
              <div className="step-text">
                <p className="text-[12px] font-medium tracking-[0.2em] uppercase md:text-[13px]" style={{ color }}>
                  {m.when}
                </p>
                <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.01em] text-white md:text-[21px]">{m.title}</h3>
                <p className="mt-1 max-w-[34ch] text-[15px] leading-[1.5] text-white/70 md:text-[16px]">{m.body}</p>
              </div>
            )
            const cardClass = '!rounded-2xl !p-4'
            const inner = (
              <>
                {content}
                <span className="mt-3 hidden items-center gap-1.5 text-[13px] text-white/70 opacity-0 transition-all duration-300 group-hover:text-amber-glow group-hover:opacity-100 group-focus-visible:opacity-100 fine:inline-flex">
                  View project
                  <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
                <ArrowDown className="absolute top-4 right-4 size-4 text-white/45 fine:hidden" aria-hidden="true" />
              </>
            )

            return (
              <Step key={m.title} i={i} color={color}>
                {!last && <Segment i={i} />}

                {/* Nodo de vidrio con ícono */}
                <span className="step-node absolute top-0 left-0 grid size-11 place-items-center rounded-full border bg-[#0b0f13]" aria-hidden="true">
                  {last && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-cyan-glow/60 [animation-duration:2.4s] motion-reduce:hidden" />
                  )}
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>

                {last ? (
                  <div>
                    {content}
                    <GlowPill href="#contact" tint="cyan" stars={1} onClick={(e) => goTo(e, 'contact')} className="mt-4 h-11 px-5 text-[15px]">
                      Let's talk <ArrowUpRight className="size-4" aria-hidden="true" />
                    </GlowPill>
                  </div>
                ) : (
                  <a
                    href="#projects"
                    onClick={(e) => goTo(e, m.project!)}
                    className="group relative -m-4 block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/60"
                  >
                    {fx ? (
                      <fx.SpotlightCard
                        theme="dark"
                        spotlightColor="rgba(245,158,11,0.16)"
                        spotlightSize={260}
                        borderGlow={0.5}
                        className={cardClass}
                        style={
                          {
                            '--spotlight-card-surface': 'transparent',
                            '--spotlight-card-shadow': 'none',
                            '--spotlight-card-border': 'transparent',
                          } as CSSProperties
                        }
                      >
                        {inner}
                      </fx.SpotlightCard>
                    ) : (
                      <div className={cardClass}>{inner}</div>
                    )}
                  </a>
                )}
              </Step>
            )
          })}
        </ol>

        <Reveal variant="heading">
          <ul aria-label="How I work" className="mt-10 flex flex-wrap gap-2 md:mt-16 md:gap-2.5">
            {workStyle.map((w) => (
              <li
                key={w}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/75 md:px-4 md:py-2 md:text-[14px]"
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
