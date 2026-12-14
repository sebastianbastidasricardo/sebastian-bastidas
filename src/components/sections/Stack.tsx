import { ToolIcon } from '@/components/brand/ToolIcon'
import { SectionTitle } from '@/components/layout/SectionTitle'
import { Reveal } from '@/components/motion/Reveal'
import { stack } from '@/data/site'

/** Ficha técnica: un renglón por área, sin tarjetas, para no competir con los proyectos. */
export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative py-24 md:py-28">
      <div className="shell">
        <SectionTitle id="stack-title" index="05">
          Tech stack
        </SectionTitle>

        <dl className="mt-9 border-b border-white/12 md:mt-14">
          {stack.map((g) => (
            <div key={g.title} className="border-t border-white/12">
              <Reveal className="grid gap-6 py-8 md:py-11 lg:grid-cols-[5fr_7fr] lg:gap-5">
                <dt className="text-[25px] leading-[1.15] font-medium tracking-[-0.025em] text-white md:text-[30px]">{g.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-7 gap-y-4 md:gap-x-9 md:gap-y-5">
                    {g.tools.map((t) => (
                      <li key={t.label} className="inline-flex items-center gap-2.5 text-[16px] whitespace-nowrap text-white/80 md:text-[18px]">
                        <ToolIcon icon={t.icon} mono className="size-[18px] text-white/55 md:size-5" />
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </dd>
              </Reveal>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
