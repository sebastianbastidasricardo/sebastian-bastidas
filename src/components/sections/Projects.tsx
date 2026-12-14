import { lazy, Suspense, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Hammer, Sprout, UsersRound, Wifi, type LucideIcon } from 'lucide-react'

import { GridBackdrop } from '@/components/backgrounds/GridBackdrop'
import { FloatingCard } from '@/components/cards/FloatingCard'
import { Reveal } from '@/components/motion/Reveal'
import { projects, type Project } from '@/data/site'

const icons: Record<Project['id'], LucideIcon> = {
  sata: Sprout,
  juventudes: UsersRound,
  forja: Hammer,
}

const glows = ['cyan', 'both', 'amber'] as const

const ProjectDialog = lazy(() => import('@/components/sections/ProjectDialog'))

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const Icon = icons[p.id]
  const [open, setOpen] = useState(false)
  // El detalle se descarga la primera vez que se abre
  const [ready, setReady] = useState(false)
  return (
    <>
    <FloatingCard height={418} glow={glows[i]} featured={i === 1}>
      <article className="flex h-full flex-col">
        <span className="relative inline-flex w-fit text-zinc-700" aria-hidden="true">
          <Icon className="size-[60px]" strokeWidth={1.3} />
          {p.id === 'sata' && (
            <Wifi className="absolute -top-1 -right-3 size-5 rotate-45 text-cyan-glow" strokeWidth={2} />
          )}
        </span>
        <h3 className="mt-10 text-[clamp(1.75rem,2.4vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.025em]">
          {p.title}
        </h3>
        <p className="mt-5 text-[17px] leading-[1.55] text-zinc-700">{p.description}</p>
        <button
          type="button"
          onPointerEnter={() => setReady(true)}
          onClick={() => {
            setReady(true)
            setOpen(true)
          }}
          aria-haspopup="dialog"
          aria-label={`View project: ${p.title}`}
          className="mt-auto inline-flex w-fit cursor-pointer items-center gap-1.5 text-[17px] font-semibold text-carbon underline-offset-4 hover:underline"
        >
          View project <ArrowUpRight className="size-[18px]" strokeWidth={2} />
        </button>
      </article>
    </FloatingCard>
    {ready && (
      <Suspense fallback={null}>
        <ProjectDialog project={p} open={open} onOpenChange={setOpen} />
      </Suspense>
    )}
    </>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative isolate scroll-mt-20 overflow-clip">
      <div className="border-b border-white/10">
        <h2
          id="projects-title"
          className="shell py-7 text-[13px] uppercase tracking-[0.24em] text-white/60 md:text-[17px]"
        >
          <Reveal variant="heading">
            <span className="text-white/85">04</span> / Featured projects
          </Reveal>
        </h2>
      </div>

      <div className="relative isolate py-24 md:py-32">
        <GridBackdrop />
        {/* Celular: las tarjetas se apilan una sobre otra al bajar, con position: sticky (sin JavaScript).
            Los márgenes hacen que las tres se suelten al mismo tiempo al final. */}
        <ul className="shell max-md:pb-10 md:grid md:grid-cols-3 md:gap-10 lg:gap-14">
          {projects.map((p, i) => (
            <li
              key={p.id}
              id={`project-${p.id}`}
              className="max-md:sticky max-md:top-[calc(12svh+var(--i)*20px)] max-md:mb-[calc((2-var(--i))*20px)] max-md:not-first:mt-12"
              style={{ '--i': i } as CSSProperties}
            >
              <Reveal delay={i * 0.12} className="max-md:[--d:0s]!">
                <ProjectCard p={p} i={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
