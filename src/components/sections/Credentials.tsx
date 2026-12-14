import { ArrowUpRight, Check } from 'lucide-react'

import { InstitutionMark } from '@/components/brand/InstitutionMark'
import { SectionTitle } from '@/components/layout/SectionTitle'
import { Reveal } from '@/components/motion/Reveal'
import { credentials } from '@/data/site'

const earned = credentials.filter((c) => !c.inProgress)
const inProgress = credentials.filter((c) => c.inProgress)

const count = (n: number) => ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][n] ?? String(n)

/** Cada diploma lleva su propia roseta (scripts/guilloche.mjs). */
const petals = [9, 12, 15]

/** Vitrina: las credenciales obtenidas se ven y se verifican de un vistazo; las que están en curso van debajo. */
export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="relative py-24 md:py-28 fine:scroll-mt-12">
      <div className="shell">
        <SectionTitle id="credentials-title" index="03">
          Credentials
        </SectionTitle>

        <Reveal variant="heading">
          <p className="mt-6 text-[clamp(2.3rem,4.4vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-white md:mt-8">
            {count(earned.length)} earned.{' '}
            <span className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-white/55 max-sm:block">
              {count(inProgress.length)} in progress.
            </span>
          </p>
        </Reveal>

        <ul aria-label="Earned" className="mt-9 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {earned.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={i * 0.1} className="h-full max-md:[--d:0s]!">
                <article className="diploma group relative isolate flex h-full min-h-[330px] flex-col overflow-hidden rounded-[20px] md:min-h-[420px] lg:min-h-[452px]">
                  <img
                    src={`/images/fx/guilloche-${petals[i % petals.length]}.svg`}
                    alt=""
                    width={400}
                    height={400}
                    loading="lazy"
                    className="absolute -top-[105px] left-1/2 -z-10 size-[430px] max-w-none -translate-x-1/2 transition-transform duration-[1400ms] ease-out md:-top-[74px] fine:group-hover:rotate-[14deg]"
                  />
                  <div className="grid min-h-[172px] flex-1 place-items-center">
                    <InstitutionMark id={c.id} />
                  </div>
                  <div className="px-6 pb-5 lg:px-7 lg:pb-6">
                    <p className="text-[13px] text-white/60 md:text-[14px]">{c.institution}</p>
                    <h3 className="mt-2 text-[21px] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-white md:min-h-[2.5em] lg:text-[23px]">
                      {c.title}
                    </h3>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[14px] text-white/70">
                      <span className="inline-flex items-center gap-2">
                        <Check className="size-4 text-cyan-300" strokeWidth={2} aria-hidden="true" />
                        Earned {c.year}
                      </span>
                      {/* El enlace cubre toda la tarjeta: en celular se puede tocar en cualquier parte */}
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verify ${c.title}, ${c.institution}`}
                        className="inline-flex items-center gap-1.5 text-white outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-white/60"
                      >
                        Verify
                        <ArrowUpRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="heading" className="mt-7 md:mt-11">
          <ul aria-label="In progress" className="grid max-lg:divide-y max-lg:divide-white/10 lg:grid-cols-3 lg:gap-5">
            {inProgress.map((c) => (
              <li key={c.id} className="flex items-center gap-6 py-5 lg:px-7 lg:py-0">
                <span className="grid w-[108px] shrink-0 place-items-center opacity-80">
                  <InstitutionMark id={c.id} />
                </span>
                <p className="text-[16px] leading-[1.4] text-white/80">
                  <span className="mb-1 block text-[13px] text-amber-400">In progress</span>
                  <span className="sr-only">{c.institution}: </span>
                  {c.title}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
