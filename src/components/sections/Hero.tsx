import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from 'react'

import { DiagonalBeams } from '@/components/backgrounds/DiagonalBeams'
import { Portrait, PORTRAIT_SIZES } from '@/components/brand/Portrait'
import { ToolIcon, brandColor } from '@/components/brand/ToolIcon'
import { GlowCta } from '@/components/cards/GlowCta'
import { WordsIn } from '@/components/motion/WordsIn'
import { site, type ToolIcon as ToolIconId } from '@/data/site'
import { useFx } from '@/hooks/use-fx'
import { useMediaQuery } from '@/hooks/use-media-query'
import { usePortraitParallax } from '@/hooks/use-portrait-parallax'
import { cn } from '@/lib/utils'

const tech: { label: string; icon: ToolIconId }[] = [
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'React', icon: 'react' },
  { label: 'Node.js', icon: 'node' },
  { label: 'Azure', icon: 'azure' },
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
        Talk to my AI agent
        <ArrowUpRight
          className="size-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
        <span className="absolute -top-3 -right-3 grid size-7 place-items-center rounded-full border-2 border-ink bg-[#0e7490] p-0 text-[11px] font-semibold text-white shadow-[0_0_14px_rgba(8,145,178,0.8)]">
          AI
        </span>
      </GlowCta>

      <a
        href="#projects"
        className="group inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[17px] text-white/80 transition-colors hover:border-white hover:text-white"
      >
        View projects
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
  const fx = useFx()
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const parallaxRef = usePortraitParallax(desktop)
  const sectionRef = useRef<HTMLElement>(null)
  // tras la entrada, el título pasa a ser interactivo (solo con mouse)
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 1600)
    return () => window.clearTimeout(timer)
  }, [])
  // Con la página ya quieta se adelanta el archivo del chat: al tocar el botón abre al instante
  useEffect(() => {
    const timer = window.setTimeout(() => void import('@/components/agent/AgentChatSheet'), 5000)
    return () => window.clearTimeout(timer)
  }, [])
  const Live = desktop && settled && fx ? fx.VariableProximity : null

  return (
    <section ref={sectionRef} id="home" data-live="" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Ámbar arriba y cian abajo, como la luz del retrato (pelo cálido, fondo frío) */}
      <DiagonalBeams mouseInfluence={0.55} />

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
        <div ref={parallaxRef} className="relative h-[min(92svh,860px)] w-full will-change-transform">
          {/* Contorno de luz: la luz cian de atrás roza el hombro derecho (separa la figura del fondo) */}
          <Portrait
            alt=""
            sizes={PORTRAIT_SIZES}
            className={cn(portraitLayer, 'brightness-0 drop-shadow-[7px_-3px_18px_rgba(34,211,238,0.55)] [mask-image:radial-gradient(ellipse_55%_50%_at_88%_78%,#000_35%,transparent_100%)]')}
          />
          {/* Silueta opaca: el cuerpo tapa los haces de luz, como en la realidad */}
          <Portrait
            alt=""
            sizes={PORTRAIT_SIZES}
            className={cn(portraitLayer, 'brightness-0 opacity-90', sideFade)}
          />
          <Portrait
            alt=""
            sizes={PORTRAIT_SIZES}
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
        </div>
      </div>

      <div className="shell relative flex flex-col pt-[88px] phone-desktop:pt-[150px] lg:min-h-[100svh] lg:justify-center lg:pt-24 lg:pb-16">
        <div className="relative z-10 max-w-[860px] pl-0 phone-desktop:max-w-none lg:pl-[52px] min-[1760px]:max-w-none">
          <h1 className="sr-only">
            {site.name} — Full Stack Developer &amp; AI Agents
          </h1>

          <div aria-hidden="true" className="min-[1760px]:flex min-[1760px]:flex-wrap min-[1760px]:items-baseline min-[1760px]:gap-x-[0.24em] min-[1760px]:text-[min(4vw,5.6rem)]">
            {/* Firma editorial: nombre + ciudad, sin competir con el título */}
            <div
              id="hero-name"
              className="group/name pointer-events-auto min-[1760px]:basis-full animate-in fade-in mb-4 flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-white/80 uppercase duration-1000 phone-desktop:mb-9 phone-desktop:gap-6 phone-desktop:text-[25px] lg:mb-6 lg:gap-4 lg:text-[14px] lg:tracking-[0.26em]"
            >
              <span className="h-px w-7 bg-amber-glow shadow-[0_0_8px_rgba(245,158,11,0.8)] transition-[width] duration-500 ease-out phone-desktop:w-16 lg:w-10 lg:group-hover/name:w-16" aria-hidden="true" />
              <span>
                {site.name}
                <span className="text-white/45 max-[350px]:hidden"> · Cali<span className="hidden sm:inline">, Colombia</span></span>
              </span>
            </div>
            {Live ? (
              <Live label="Full Stack" containerRef={sectionRef} {...proximity} className="block text-[clamp(2.6rem,12.4vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.045em] text-white lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:leading-[1.02]" />
            ) : (
              <WordsIn text="Full Stack" className="text-[clamp(2.6rem,12.4vw,3.6rem)] phone-desktop:text-[12.4vw] leading-[0.98] font-bold tracking-[-0.045em] text-white lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:leading-[1.02]" />
            )}
            <div className="flex flex-wrap items-baseline gap-x-[0.24em] text-[clamp(2.6rem,12.4vw,3.6rem)] phone-desktop:text-[12.4vw] leading-[1.02] lg:text-[clamp(3rem,5.7vw,5.6rem)] min-[1760px]:text-[min(4vw,5.6rem)] min-[1760px]:contents">
              {Live ? (
                <Live label="Developer" containerRef={sectionRef} {...proximity} className="font-bold tracking-[-0.045em] text-white" />
              ) : (
                <WordsIn text="Developer" delay={0.12} className="font-bold tracking-[-0.045em] text-white" />
              )}
              {/* Un reflejo cálido lo recorre cada ~10 s */}
              <span className="word block font-serif font-normal tracking-[-0.01em] text-white [font-size:1.08em] phone-desktop:basis-full lg:basis-full" style={{ '--d': '0.26s' } as CSSProperties}>
                <span className="shine inline-block">&amp; AI Agents</span>
              </span>
            </div>
          </div>

          <div className="mt-5 h-px max-w-[790px] bg-white/20 phone-desktop:mt-11 phone-desktop:max-w-none lg:mt-6 min-[1760px]:max-w-[calc(min(4vw,5.6rem)*10)]" />

          {/* Palabras clave del stack: estáticas, en tono de ficha técnica */}
          <ul
            aria-label="Main technologies"
            className="mt-4 flex items-center justify-between gap-x-2 text-[clamp(11px,3.35vw,14px)] font-medium text-white/75 sm:justify-start sm:gap-x-6 phone-desktop:mt-9 phone-desktop:justify-between phone-desktop:text-[24px] lg:mt-6 lg:flex-wrap lg:gap-y-3 lg:tracking-[0.14em] lg:text-white/65 lg:uppercase lg:max-w-[min(790px,calc(100vw-640px))] lg:gap-x-6 lg:text-[13px]"
          >
            {tech.map((t) => (
              <li
                key={t.label}
                style={{ '--brand': techColor[t.icon] } as CSSProperties}
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-[var(--brand)]"
              >
                <ToolIcon icon={t.icon} mono className="hidden size-5 sm:block phone-desktop:size-8" />
                {t.label}
              </li>
            ))}
          </ul>

          <HeroActions onChat={openChat} onWarm={warmChat} className="mt-8 hidden gap-x-9 gap-y-6 lg:flex" />
        </div>
      </div>

      {/* Móvil/tablet: la cara queda entera entre las tecnologías y los botones en cualquier alto de pantalla.
          El mentón está al 71% de la foto: se ancla justo encima de los botones y el buzo sigue por detrás. */}
      <div className="relative mt-3 flex min-h-[310px] flex-1 flex-col lg:hidden">
        <div className="relative min-h-0 flex-1">
          <div className="absolute bottom-0 left-1/2 aspect-square h-[141%] max-h-[560px] -translate-x-1/2 translate-y-[29%] [mask-image:linear-gradient(to_bottom,#000_76%,transparent_95%),linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in] sm:max-h-[720px] phone-desktop:max-h-[1300px]">
            <Portrait
              alt={`Portrait of ${site.fullName}`}
              sizes={PORTRAIT_SIZES}
              className="relative h-full w-full object-contain object-bottom"
            />
            {/* Degradado simple, sin recortar por la silueta: esa máscara bloqueaba el celular al cargar */}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,#040608_4%,rgba(4,6,8,0.9)_13%,rgba(4,6,8,0.55)_22%,rgba(4,6,8,0.18)_30%,transparent_37%)]" />
          </div>
        </div>

        <HeroActions
          onChat={openChat}
          onWarm={warmChat}
          className="shell relative z-10 flex-col items-stretch gap-4 pt-2 pb-7 sm:items-center [&>a]:self-center [&>div]:w-full sm:[&>div]:w-auto [&_button]:w-full sm:[&_button]:w-auto phone-desktop:gap-9 phone-desktop:pb-16 phone-desktop:[&_button]:h-[116px] phone-desktop:[&_button]:rounded-full phone-desktop:[&_button]:px-20 phone-desktop:[&_button]:text-[36px] phone-desktop:[&>a]:text-[34px] phone-desktop:[&_svg]:size-9"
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
