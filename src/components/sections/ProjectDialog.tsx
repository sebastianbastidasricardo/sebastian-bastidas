import { ArrowUpRight, Lock, X } from 'lucide-react'

import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Project } from '@/data/site'
import { cn } from '@/lib/utils'

const label = 'text-[12px] uppercase tracking-[0.2em] text-amber-glow'

/** Detalle del proyecto: ventana centrada en escritorio y panel inferior en móvil. */
export function ProjectDialog({
  project: p,
  open,
  onOpenChange,
}: {
  project: Project
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className={cn(
          'block max-h-[88svh] overflow-y-auto overscroll-contain border border-white/10 bg-[#070a0d] p-0 text-white shadow-[0_0_0_100vmax_rgba(0,0,0,0.6)] ring-0 duration-300',
          'max-md:top-auto max-md:bottom-0 max-md:left-0 max-md:max-w-none max-md:translate-x-0 max-md:translate-y-0 max-md:rounded-b-none max-md:rounded-t-3xl max-md:data-open:slide-in-from-bottom max-md:data-closed:slide-out-to-bottom',
          'md:w-[min(1040px,calc(100%-4rem))] md:max-w-none md:rounded-3xl',
        )}
      >
        <DialogClose
          aria-label="Cerrar"
          className="sticky top-4 z-10 float-right mt-4 mr-4 -mb-14 grid size-10 place-items-center rounded-full border border-white/15 bg-[#070a0d]/80 text-white/80 backdrop-blur transition-colors hover:text-white"
        >
          <X className="size-5" strokeWidth={1.75} />
        </DialogClose>

        <div className="grid lg:grid-cols-2">
          <figure className="lg:flex lg:flex-col lg:justify-center lg:border-r lg:border-white/10 lg:p-8">
            <img
              src={p.image.src}
              alt={p.image.alt}
              width={1440}
              height={720}
              className="aspect-[2/1] w-full object-cover lg:rounded-xl lg:border lg:border-white/10"
            />
            {p.image.caption && (
              <figcaption className="px-6 pt-3 text-[13px] text-white/45 lg:px-0">{p.image.caption}</figcaption>
            )}
            <ul aria-label="Tecnologías" className="flex flex-wrap gap-2 px-6 pt-5 lg:px-0">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[13px] text-white/75">
                  {t}
                </li>
              ))}
            </ul>
          </figure>

          <div className="p-6 pb-8 lg:p-8">
            <DialogTitle className="pr-12 text-[28px] font-bold leading-tight tracking-[-0.025em]">{p.title}</DialogTitle>

            <h4 className={cn(label, 'mt-6')}>Problema</h4>
            <DialogDescription className="mt-2 text-[16px] leading-relaxed text-white/75">{p.problem}</DialogDescription>

            <h4 className={cn(label, 'mt-5')}>Qué hice</h4>
            <ul className="mt-2 grid gap-1.5 text-[16px] leading-relaxed text-white/75">
              {p.work.map((w) => (
                <li key={w} className="relative pl-4 before:absolute before:top-[0.72em] before:left-0 before:size-1 before:rounded-full before:bg-cyan-glow">
                  {w}
                </li>
              ))}
            </ul>

            <h4 className={cn(label, 'mt-5')}>Resultado</h4>
            <p className="mt-2 text-[16px] leading-relaxed text-white">{p.result}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {p.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    'inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[15px] font-medium transition-colors',
                    i === 0 ? 'bg-white text-carbon hover:bg-white/85' : 'border border-white/20 text-white hover:bg-white/10',
                  )}
                >
                  {l.label} <ArrowUpRight className="size-4" strokeWidth={2} />
                </a>
              ))}
              {p.privateNote && (
                <p className="inline-flex items-center gap-2 text-[14px] text-white/55">
                  <Lock className="size-4 shrink-0" strokeWidth={1.75} /> {p.privateNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
