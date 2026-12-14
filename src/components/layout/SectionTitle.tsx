import { Reveal } from '@/components/motion/Reveal'

/** Rótulo de sección: el mismo margen, tamaño y tono en toda la página. */
export function SectionTitle({ id, index, children }: { id: string; index: string; children: string }) {
  return (
    <h2 id={id} className="text-[12px] tracking-[0.28em] text-white/60 uppercase md:text-[14px]">
      <Reveal variant="heading">
        <span className="text-white/85">{index}</span> / {children}
      </Reveal>
    </h2>
  )
}
