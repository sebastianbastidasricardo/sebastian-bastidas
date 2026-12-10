import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { lazy, Suspense, useRef, useState, type CSSProperties } from 'react'

import { DiagonalBeams } from '@/components/backgrounds/DiagonalBeams'
import { Portrait } from '@/components/brand/Portrait'
import { ToolIcon, brandColor } from '@/components/brand/ToolIcon'
import { GlowCta } from '@/components/cards/GlowCta'
import BlurText from '@/components/reactbits/BlurText'
import ShinyText from '@/components/reactbits/ShinyText'
import VariableProximity from '@/components/reactbits/VariableProximity'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { site, type ToolIcon as ToolIconId } from '@/data/site'
import { useMediaQuery } from '@/hooks/use-media-query'
import { usePortraitParallax } from '@/hooks/use-portrait-parallax'
import { cn } from '@/lib/utils'

const tech: { label: string; icon: ToolIconId; wordmark?: boolean }[] = [
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'React', icon: 'react' },
  { label: 'Node.js', icon: 'node' },
  { label: 'AWS', icon: 'aws', wordmark: true },
]

const techColor: Record<string, string> = {
  react: '#61DAFB',
  typescript: '#3178C6',
  javascript: '#F7DF1E',
  node: '#5FA04E',
  ...brandColor,
}

const AgentChatSheet = lazy(() =>
  import('@/components/agent/AgentChatSheet').then((m) => ({ default: m.AgentChatSheet })),
)

/** Escritorio: las letras del título se engrosan (Inter variable 700→900) cerca del cursor. */
const proximity = {
  fromFontVariationSettings: "'wght' 700",
  toFontVariationSettings: "'wght' 900",
  radius: 170,
  falloff: 'gaussian' as const,
  smoothing: 0.18,
}

/** Capas del retrato de escritorio (contorno, silueta, foto) apiladas en el mismo recuadro. */
const portraitLayer = 'absolute inset-0 h-full w-full object-contain object-bottom'
/** Desvanecido lateral: a la izquierda hacia el texto, a la derecha para disolver el hombro. */
const sideFade = '[mask-image:linear-gradient(to_right,transparent,#000_18%,#000_86%,transparent)]'

/** Sombra sobre el buzo, limitada a la silueta del retrato. */
const shadowBottom =
  'portrait-shadow absolute inset-0 bg-[linear-gradient(to_top,#040608_0%,rgba(4,6,8,0.9)_8%,rgba(4,6,8,0.6)_18%,rgba(4,6,8,0.25)_30%,transparent_42%)]'
const shadowLeft =
  'portrait-shadow absolute inset-0 bg-[radial-gradient(ellipse_48%_38%_at_14%_100%,#040608_25%,rgba(4,6,8,0.55)_60%,transparent_100%)]'

function HeroActions({
  onChat,
  onWarm,
  className,
}: {
  onChat: () => void
  onWarm: () => void
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap items-center', className)}>
      <GlowCta onClick={onChat} onPointerEnter={onWarm} onFocus={onWarm}>
        Hablar con mi Agente IA
        <ArrowUpRight
          className="size-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
        <Badge className="absolute -top-3 -right-3 size-7 rounded-full border-2 border-ink bg-cyan-glow p-0 text-[11px] font-semibold text-white shadow-[0_0_14px_rgba(8,145,178,0.8)]">
          AI
        </Badge>
      </GlowCta>

      <a
        href="#proyectos"
        className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[17px] text-white/80 transition-colors hover:border-white hover:text-white"
      >
        Ver Proyectos
        <ArrowDown className="size-[18px] transition-transform group-hover:translate-y-0.5" strokeWidth={1.75} />
      </a>
    </div>
  )
}

export function Hero() {
  const [chatOpen, setChatOpen] = useState(false)
  // El chat se descarga la primera vez que se abre (o al pasar el cursor por el botón)
  const [chatReady, setChatReady] = useState(false)
  const openChat = () => {
    setChatReady(true)
    setChatOpen(true)
  }
  const warmChat = () => setChatReady(true)
  const [shine, setShine] = useState(false)
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  const parallax = usePortraitParallax(desktop)
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  // tras la entrada, el título pasa a ser interactivo (solo con mouse)
  const live = desktop && shine && !reduced

  return (
    <section ref={sectionRef} id="inicio" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Ámbar arriba y cian abajo, como la luz del retrato (pelo cálido, fondo frío) */}
      <DiagonalBeams flip mouseInfluence={0.55} />

      {/* Escritorio: la sombra de la esquina inferior derecha sigue hasta el borde de la pantalla
          (tapa el haz cian detrás del hombro, sin corte de tono entre foto y fondo) */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_42%_55%_at_100%_100%,#040608_32%,rgba(4,6,8,0.75)_58%,transparent_100%)] lg:block"
        aria-hidden="true"
      />

      {/* Escritorio: retrato a la derecha */}
      <div
        className="pointer-events-none absolute inset-y-0 right-[max(0px,calc((100vw-1272px)/2-300px))] hidden w-[52%] max-w-[760px] items-end lg:flex"
        aria-hidden="true"
      >
        <motion.div style={parallax} className="relative h-[min(92svh,860px)] w-full will-change-transform">
          {/* Contorno de luz: la luz cian de atrás roza el hombro derecho (separa la figura del fondo) */}
          <Portrait
            alt=""
            sizes="(min-width: 1024px) 52vw, 100vw"
            className={cn(portraitLayer, 'brightness-0 drop-shadow-[7px_-3px_18px_rgba(34,211,238,0.55)] [mask-image:radial-gradient(ellipse_55%_50%_at_88%_78%,#000_35%,transparent_100%)]')}
          />
          {/* Silueta opaca: el cuerpo tapa los haces de luz, como en la realidad */}
          <Portrait
            alt=""
            sizes="(min-width: 1024px) 52vw, 100vw"
            className={cn(portraitLayer, 'brightness-0 opacity-90', sideFade)}
          />
          <Portrait
            alt=""
            sizes="(min-width: 1024px) 52vw, 100vw"
            className={cn(
              portraitLayer,
              '[mask-image:linear-gradient(to_bottom,#000_68%,transparent_99%),linear-gradient(to_right,transparent,#000_18%,#000_86%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]',
            )}
          />
          <div className={cn('absolute inset-0', sideFade)}>
            <div className={shadowBottom} />
            <div className={shadowLeft} />
          </div>
          {/* El hombro cortado por el borde de la foto se pierde en la sombra */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_32%_42%_at_100%_100%,#040608_30%,rgba(4,6,8,0.6)_60%,transparent_100%)]" />
        </motion.div>
      </div>

      <div className="shell relative flex flex-col pt-[92px] lg:min-h-[100svh] lg:justify-center lg:pt-24 lg:pb-16">
        <div className="relative z-10 max-w-[860px] pl-0 lg:pl-[52px] min-[1760px]:max-w-none">
          <h1 className="sr-only">
            {site.name} — Full Stack Developer &amp; AI Agents
          </h1>

          <div aria-hidden="true" className="min-[1760px]:flex min-[1760px]:flex-wrap min-[1760px]:items-baseline min-[1760px]:gap-x-[0.24em] min-[1760px]:text-[min(4vw,5.6rem)]">
            {/* Firma editorial: nombre + ciudad, sin competir con el título */}
            <div
              id="hero-name"
              className="group/name pointer-events-auto min-[1760px]:basis-full animate-in fade-in mb-4 flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-white/80 uppercase duration-1000 lg:mb-6 lg:gap-4 lg:text-[14px] lg:tracking-[0.26em]"
            >
              <span className="h-px w-7 bg-amber-glow shadow-[0_0_8px_rgba(245,158,11,0.8)] transition-[width] duration-500 ease-out lg:w-10 lg:group-hover/name:w-16" aria-hidden="true" />
              <span>
                {site.name}
                <span className="text-white/45"> · Cali<span className="hidden sm:inline">, Colombia</span></span>
              </span>
            </div>
            {live ? (
              <VariableProximity label="Full Stack" containerRef={sectionRef} {...proximity} className="block text-[clamp(2.6rem,12.4vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.045em] text-white lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:leading-[1.02]" />
            ) : (
              <BlurText text="Full Stack" trigger="load" delay={110} className="text-[clamp(2.6rem,12.4vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.045em] text-white lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:leading-[1.02]" />
            )}
            <div className="flex flex-wrap items-baseline gap-x-[0.24em] text-[clamp(2.6rem,12.4vw,3.6rem)] leading-[1.02] lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:contents">
              {live ? (
                <VariableProximity label="Developer" containerRef={sectionRef} {...proximity} className="font-bold tracking-[-0.045em] text-white" />
              ) : (
                <BlurText text="Developer" trigger="load" delay={110} className="font-bold tracking-[-0.045em] text-white" />
              )}
              {/* Entra con desenfoque; después un reflejo cálido lo recorre cada ~7 s */}
              {shine ? (
                <ShinyText
                  text="& AI Agents"
                  color="#FFFFFF"
                  shineColor="#FBD38D"
                  speed={2.6}
                  delay={7}
                  shineWidth={34}
                  glow={0.2}
                  className="font-serif font-normal tracking-[-0.01em] [font-size:1.08em] lg:basis-full"
                />
              ) : (
                <BlurText
                  text="& AI Agents"
                  trigger="load"
                  delay={260}
                  onAnimationComplete={() => setShine(true)}
                  className="font-serif font-normal tracking-[-0.01em] text-white [font-size:1.08em] lg:basis-full"
                />
              )}
            </div>
          </div>

          <Separator className="mt-5 max-w-[790px] bg-white/20 lg:mt-6 min-[1760px]:max-w-[calc(min(4vw,5.6rem)*10)]" />

          {/* Palabras clave del stack: estáticas, en tono de ficha técnica */}
          <ul
            aria-label="Tecnologías principales"
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] font-medium tracking-[0.14em] text-white/65 uppercase lg:mt-6 lg:max-w-[min(790px,calc(100vw-640px))] lg:gap-x-6 lg:text-[13px]"
          >
            {tech.map((t) => (
              <li
                key={t.label}
                style={{ '--brand': techColor[t.icon] } as CSSProperties}
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-[var(--brand)]"
              >
                <ToolIcon icon={t.icon} mono className={t.wordmark ? 'h-6 translate-y-[3px] lg:h-7' : 'size-[18px] lg:size-5'} />
                {t.wordmark ? <span className="sr-only">{t.label}</span> : t.label}
              </li>
            ))}
          </ul>

          <HeroActions onChat={openChat} onWarm={warmChat} className="mt-8 hidden gap-x-9 gap-y-6 lg:flex" />
        </div>
      </div>

      {/* Móvil/tablet: retrato abajo, con los CTA sobre la sombra del buzo (zona del pulgar) */}
      <div className="relative -mt-6 flex min-h-[250px] flex-1 [@media(min-height:720px)]:min-h-[340px] flex-col justify-end lg:hidden">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_8%)]">
          {/* Caja cuadrada = mismo recuadro que la foto, para que la sombra calce con la silueta */}
          <div className="absolute bottom-0 left-1/2 aspect-square h-full max-h-[540px] -translate-x-1/2 [mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)] sm:max-h-[680px]">
            <Portrait
              alt={`Retrato de ${site.fullName}`}
              sizes="(min-width: 640px) 540px, 130vw"
              className="relative h-full w-full object-contain object-bottom"
            />
            <div className="portrait-shadow absolute inset-0 bg-[linear-gradient(to_top,#040608_0%,rgba(4,6,8,0.95)_16%,rgba(4,6,8,0.7)_28%,rgba(4,6,8,0.25)_40%,transparent_52%)]" />
            <div className={shadowLeft} />
          </div>
        </div>

        <HeroActions
          onChat={openChat}
          onWarm={warmChat}
          className="shell relative z-10 flex-col items-stretch gap-5 pb-8 sm:items-center [&>a]:self-center [&>div]:w-full sm:[&>div]:w-auto [&_button]:w-full sm:[&_button]:w-auto"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-40 bg-gradient-to-b from-transparent to-ink lg:h-28"
        aria-hidden="true"
      />

      {chatReady && (
        <Suspense fallback={null}>
          <AgentChatSheet open={chatOpen} onOpenChange={setChatOpen} />
        </Suspense>
      )}
    </section>
  )
}
