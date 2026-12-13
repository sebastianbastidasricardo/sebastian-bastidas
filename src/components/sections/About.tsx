import { ArrowDown, ArrowUpRight, Hammer, Handshake, Sprout, UsersRound, type LucideIcon } from 'lucide-react'
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react'
import { useRef, type CSSProperties } from 'react'
import { site } from '@/data/site'

import { Reveal } from '@/components/motion/Reveal'
import CursorGrid from '@/components/reactbits/CursorGrid'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import StarBorder from '@/components/reactbits/StarBorder'
import { useMediaQuery } from '@/hooks/use-media-query'
import { cn } from '@/lib/utils'

type Milestone = { when: string; title: string; body: string; icon: LucideIcon; project?: string }

/** La trayectoria en cuatro hitos; cada proyecto lleva a su tarjeta y el último invita a hablar. */
const milestones: Milestone[] = [
  { when: '2025 – 2026', title: 'SATA', body: 'Aprendí IoT y LoRaWAN para alertar el riesgo de botrytis.', icon: Sprout, project: 'sata' },
  { when: '2026', title: 'Juventudes Cali', body: 'Mis agentes hacen el 50% de la investigación del equipo.', icon: UsersRound, project: 'juventudes' },
  { when: '2026', title: 'Agentes con Forja', body: 'Venden por WhatsApp, Instagram y Facebook.', icon: Hammer, project: 'forja' },
  { when: 'Ene 2027', title: '¿Tu equipo?', body: 'Busco mi práctica para crecer junto a gente con más experiencia.', icon: Handshake },
]

const workStyle = ['Scrum', 'Git', 'Code review', 'Inglés C1']

const AMBER = '#F59E0B'
const CYAN = '#22D3EE'

// Escritorio: cada tramo tarda SEG s en trazarse y el nodo siguiente se enciende al llegar
const SEG = 0.55
// Pulso de luz que recorre la línea en bucle (como un dato entre sistemas)
const CYCLE = 8
const TRAVEL = 1.1
const HOP = 1.5
const LOOP_START = 2.4

const nodeVariants: Variants = {
  off: { borderColor: 'rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.4)', boxShadow: '0 0 0 0 rgba(0,0,0,0)' },
  on: (c: { delay: number; color: string }) => ({
    borderColor: c.color,
    color: c.color,
    boxShadow: `0 0 22px -4px ${c.color}`,
    transition: { duration: 0.5, delay: c.delay },
  }),
}
const textVariants: Variants = {
  off: { opacity: 0.3, y: 8 },
  on: (c: { delay: number }) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: c.delay, ease: [0.22, 1, 0.36, 1] } }),
}

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

/** Tramo de línea entre un nodo y el siguiente: se traza, deja un rastro y (escritorio) lleva el pulso. */
function Segment({ i, desktop, loop, reduced }: { i: number; desktop: boolean; loop: boolean; reduced: boolean }) {
  const toNext = i === milestones.length - 2
  const fill = toNext ? `linear-gradient(${desktop ? 'to right' : 'to bottom'}, ${AMBER}, ${CYAN})` : AMBER
  const axis = desktop ? 'width' : 'height'
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute bg-white/10',
        desktop ? 'top-[21.5px] left-[52px] h-px w-[calc(100%-20px)]' : 'top-[52px] left-[21.5px] h-[calc(100%-32px)] w-px',
      )}
    >
      <motion.span
        className="absolute top-0 left-0 block"
        style={{ background: fill, [desktop ? 'height' : 'width']: '1px' }}
        initial={reduced ? false : { [axis]: '0%' }}
        whileInView={{ [axis]: '100%' }}
        viewport={{ once: true, amount: desktop ? 0 : 1, margin: desktop ? '0px' : '0px 0px -12% 0px' }}
        transition={{ duration: desktop ? SEG : 0.7, delay: desktop ? 0.2 + i * SEG : 0, ease: 'easeInOut' }}
      />
      {loop && (
        <motion.span
          className="absolute -top-[2px] h-[5px] w-14 rounded-full"
          style={{
            x: '-100%',
            background: `linear-gradient(to right, transparent, ${toNext ? CYAN : '#FDE68A'})`,
            boxShadow: `0 0 12px 2px ${toNext ? CYAN : AMBER}`,
          }}
          initial={{ left: '0%', opacity: 0 }}
          animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: TRAVEL,
            delay: LOOP_START + i * HOP,
            repeat: Infinity,
            repeatDelay: CYCLE - TRAVEL,
            ease: 'easeInOut',
            opacity: { duration: TRAVEL, times: [0, 0.15, 0.85, 1], delay: LOOP_START + i * HOP, repeat: Infinity, repeatDelay: CYCLE - TRAVEL },
          }}
        />
      )}
    </span>
  )
}

export function About() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = !!useReducedMotion()
  const desktop = useMediaQuery('(min-width: 1024px)')
  const fine = useMediaQuery('(pointer: fine)')
  const inView = useInView(listRef, { amount: 0.5 })
  const loop = desktop && inView && !reduced

  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="relative isolate scroll-mt-20 overflow-clip">
      <div className="border-b border-white/10">
        <h2 id="sobre-mi-title" className="shell py-7 text-[13px] tracking-[0.24em] text-white/60 uppercase md:text-[17px]">
          <Reveal variant="heading">
            <span className="text-white/85">02</span> / Sobre mí
          </Reveal>
        </h2>
      </div>

      {/* Escritorio: cuadrícula tenue que se ilumina bajo el cursor (textura sin contenido extra) */}
      {desktop && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[78px] bottom-0 -z-10 [mask-image:radial-gradient(ellipse_70%_70%_at_55%_60%,#000_30%,transparent_100%)]"
          aria-hidden="true"
        >
          <CursorGrid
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
            Estudiante de <span className="font-serif text-[1.1em] tracking-[-0.01em]">Análisis y Desarrollo de Software</span>{' '}
            en el SENA, en Cali. <span className="text-white/50">Aprendo resolviendo problemas reales.</span>
          </p>
        </Reveal>

        <ol ref={listRef} aria-label="Trayectoria" className="relative mt-8 grid gap-7 md:mt-16 lg:grid-cols-4 lg:gap-10">
          {milestones.map((m, i) => {
            const last = i === milestones.length - 1
            const color = last ? CYAN : AMBER
            const delay = desktop ? 0.2 + i * SEG : 0
            const Icon = m.icon
            const target = m.project ? (desktop ? `proyecto-${m.project}` : 'proyectos') : 'contacto'

            const content = (
              <>
                <motion.p
                  variants={textVariants}
                  custom={{ delay }}
                  className="text-[12px] font-medium tracking-[0.2em] uppercase md:text-[13px]"
                  style={{ color }}
                >
                  {m.when}
                </motion.p>
                <motion.div variants={textVariants} custom={{ delay: delay + 0.05 }}>
                  <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.01em] text-white md:text-[21px]">{m.title}</h3>
                  <p className="mt-1 max-w-[34ch] text-[15px] leading-[1.5] text-white/65 md:text-[16px]">{m.body}</p>
                </motion.div>
              </>
            )

            return (
              <motion.li
                key={m.title}
                initial={reduced ? 'on' : 'off'}
                whileInView="on"
                viewport={{ once: true, amount: desktop ? 0.5 : 1, margin: desktop ? '0px' : '0px 0px -12% 0px' }}
                className="relative pl-16 lg:pt-16 lg:pl-0"
              >
                {!last && <Segment i={i} desktop={desktop} loop={loop} reduced={reduced} />}

                {/* Nodo de vidrio con ícono */}
                <motion.span
                  variants={nodeVariants}
                  custom={{ delay, color }}
                  className="absolute top-0 left-0 grid size-11 place-items-center rounded-full border bg-[#0b0f13]/85 backdrop-blur-sm"
                  aria-hidden="true"
                >
                  {last && !reduced && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-cyan-glow/60 [animation-duration:2.4s]" />
                  )}
                  <Icon className="size-5" strokeWidth={1.75} />
                </motion.span>

                {last ? (
                  <div>
                    {content}
                    <motion.div variants={textVariants} custom={{ delay: delay + 0.15 }} className="mt-4">
                      <StarBorder
                        as="a"
                        href="#contacto"
                        onClick={(e: React.MouseEvent) => {
                          e.preventDefault()
                          goTo(target)
                        }}
                        color={CYAN}
                        trailColor={AMBER}
                        stars={1}
                        duration={4.5}
                        thickness={1}
                        glow={0.7}
                        radius={22}
                        hover="lap"
                        backgroundColor="rgba(8,145,178,0.14)"
                        textColor="#FFFFFF"
                        borderColor="rgba(255,255,255,0.16)"
                        className="h-11 px-5 text-[15px]"
                      >
                        Hablemos <ArrowUpRight className="ml-1.5 size-4" aria-hidden="true" />
                      </StarBorder>
                    </motion.div>
                  </div>
                ) : (
                  <a
                    href={`#${target}`}
                    onClick={(e) => {
                      e.preventDefault()
                      goTo(target)
                    }}
                    className="group -m-4 block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/60"
                    aria-label={`${m.title}: ${m.body} Ver proyecto`}
                  >
                    <SpotlightCard
                      theme="dark"
                      spotlightColor="rgba(245,158,11,0.16)"
                      spotlightSize={260}
                      borderGlow={0.5}
                      className="!rounded-2xl !p-4"
                      style={
                        {
                          '--spotlight-card-surface': 'transparent',
                          '--spotlight-card-shadow': 'none',
                          '--spotlight-card-border': 'transparent',
                        } as CSSProperties
                      }
                    >
                      {content}
                      {fine ? (
                        <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-white/70 opacity-0 transition-all duration-300 group-hover:text-amber-glow group-hover:opacity-100 group-focus-visible:opacity-100">
                          Ver proyecto
                          <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                        </span>
                      ) : (
                        <ArrowDown className="absolute top-4 right-4 size-4 text-white/45" aria-hidden="true" />
                      )}
                    </SpotlightCard>
                  </a>
                )}
              </motion.li>
            )
          })}
        </ol>

        <Reveal variant="heading">
          <ul aria-label="Cómo trabajo" className="mt-10 flex flex-wrap gap-2 md:mt-16 md:gap-2.5">
            {workStyle.map((w) => (
              <li
                key={w}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/75 md:px-4 md:py-2 md:text-[14px]"
              >
                {w === 'Inglés C1' ? (
                  <a
                    href={site.englishCert}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Inglés C1: ver certificado EF SET"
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
