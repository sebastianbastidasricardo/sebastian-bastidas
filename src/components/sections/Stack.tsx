import { useMediaQuery } from '@/hooks/use-media-query'
import { Reveal } from '@/components/motion/Reveal'
import { GridBackdrop } from '@/components/backgrounds/GridBackdrop'
import { ToolIcon } from '@/components/brand/ToolIcon'
import { FloatingCard } from '@/components/cards/FloatingCard'
import { stack, type StackGroup } from '@/data/site'

const glows = ['cyan', 'both', 'amber'] as const

type Tool = StackGroup['tools'][number]

/** Agrupa los pills en filas; `joinPrev` los pone junto al anterior. */
function toRows(tools: Tool[]): Tool[][] {
  const rows: Tool[][] = []
  for (const t of tools) {
    if (t.joinPrev && rows.length) rows[rows.length - 1].push(t)
    else rows.push([t])
  }
  return rows
}

export function Stack() {
  const compact = useMediaQuery('(max-width: 1023px)')
  // en celulares angostos los pills ocupan más filas
  const narrow = useMediaQuery('(max-width: 389px)')
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative isolate overflow-hidden">
      <div className="border-b border-white/10">
        <h2
          id="stack-title"
          className="shell py-7 text-center text-[13px] uppercase tracking-[0.3em] text-white/60 md:text-[17px]"
        >
          <Reveal variant="heading">
            <span className="text-white/85">05</span> / Stack técnico &amp; herramientas
          </Reveal>
        </h2>
      </div>

      <div className="relative isolate py-24 md:py-32">
        <GridBackdrop />
        <ul className="mx-auto grid w-[calc(100%-48px)] max-w-[1136px] gap-12 md:grid-cols-3 md:gap-10 lg:gap-16">
          {stack.map((g, i) => (
            <li key={g.index}>
              <Reveal delay={compact ? 0 : i * 0.12}>
              <FloatingCard height={compact ? (narrow ? [434, 400, 430] : [384, 400, 330])[i] : 472} glow={glows[i]} featured={i === 1} bodyClassName="p-8">
                <h3 className="min-h-[2.3em] text-[clamp(1.5rem,2.25vw,2.05rem)] font-bold leading-[1.15] tracking-[-0.025em]">
                  <span className="text-zinc-500">{g.index} /</span> {g.title}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2.5 lg:flex-col lg:items-start">
                  {toRows(g.tools).map((row) => (
                    <li key={row[0].label} className="contents lg:flex lg:flex-wrap lg:gap-2">
                      {row.map((t) => (
                        <span
                          key={t.label}
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3.5 text-[16px] text-zinc-800 shadow-[0_1px_0_rgba(9,9,11,0.04)]"
                        >
                          <ToolIcon icon={t.icon} className="size-[18px]" />
                          {t.label}
                        </span>
                      ))}
                    </li>
                  ))}
                </ul>
              </FloatingCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
