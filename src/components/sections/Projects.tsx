import { lazy, Suspense, useState } from 'react'
import { ArrowUpRight, Hammer, Sprout, UsersRound, Wifi, type LucideIcon } from 'lucide-react'

import { GridBackdrop } from '@/components/backgrounds/GridBackdrop'
import { FloatingCard } from '@/components/cards/FloatingCard'
import { Reveal } from '@/components/motion/Reveal'
import { ProjectDialog } from '@/components/sections/ProjectDialog'
import { projects, type Project } from '@/data/site'
import { useMediaQuery } from '@/hooks/use-media-query'

const icons: Record<Project['id'], LucideIcon> = {
  sata: Sprout,
  juventudes: UsersRound,
  forja: Hammer,
}

const glows = ['cyan', 'both', 'amber'] as const

// Solo se usa en móvil: se descarga aparte y solo allí
const ScrollStack = lazy(() => import('@/components/reactbits/ScrollStack'))

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const Icon = icons[p.id]
  const [open, setOpen] = useState(false)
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
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Ver proyecto: ${p.title}`}
          className="mt-auto inline-flex w-fit cursor-pointer items-center gap-1.5 text-[17px] font-semibold text-carbon underline-offset-4 hover:underline"
        >
          Ver proyecto <ArrowUpRight className="size-[18px]" strokeWidth={2} />
        </button>
      </article>
    </FloatingCard>
    <ProjectDialog project={p} open={open} onOpenChange={setOpen} />
    </>
  )
}

export function Projects() {
  // Móvil: las tarjetas se apilan una sobre otra al hacer scroll
  const stacked = useMediaQuery('(max-width: 767px)')
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative isolate scroll-mt-20 overflow-clip">
      <div className="border-b border-white/10">
        <h2
          id="proyectos-title"
          className="shell py-7 text-[13px] uppercase tracking-[0.24em] text-white/60 md:text-[17px]"
        >
          <Reveal variant="heading">
            <span className="text-white/85">04</span> / Proyectos destacados
          </Reveal>
        </h2>
      </div>

      <div className="relative isolate py-24 md:py-32">
        <GridBackdrop />
        {stacked ? (
          <div className="shell">
            <Suspense
              fallback={
                <div className="grid gap-12">
                  {projects.map((p, i) => (
                    <ProjectCard key={p.id} p={p} i={i} />
                  ))}
                </div>
              }
            >
            <ScrollStack
              useWindowScroll
              smoothScroll={false}
              itemDistance={48}
              itemStackDistance={20}
              stackPosition="12%"
              itemScale={0.04}
              baseScale={0.9}
              holdDistance={40}
              className="[&>div]:px-0"
            >
              {projects.map((p, i) => (
                <div key={p.id}>
                  <ProjectCard p={p} i={i} />
                </div>
              ))}
            </ScrollStack>
            </Suspense>
          </div>
        ) : (
          <ul className="shell grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-14">
            {projects.map((p, i) => (
              <li key={p.id} id={`proyecto-${p.id}`}>
                <Reveal delay={i * 0.12}>
                  <ProjectCard p={p} i={i} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
