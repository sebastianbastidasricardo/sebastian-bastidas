import { Mail } from 'lucide-react'
import { lazy, Suspense } from 'react'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { site } from '@/data/site'

const Cal = lazy(() => import('@calcom/embed-react'))

/** Ventana para agendar. Se descarga la primera vez que se abre. */
export default function ScheduleDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] grid-cols-[minmax(0,1fr)] w-[min(960px,calc(100%-2rem))] max-w-none overflow-hidden border border-white/10 bg-[#070a0d] p-0 text-white fine:bg-[#070a0d]/95 fine:backdrop-blur-2xl sm:max-w-none">
        <DialogHeader className="border-b border-white/10 px-6 py-5">
          <DialogTitle className="text-[17px] font-medium">Schedule an interview</DialogTitle>
          <DialogDescription className="text-white/50">
            Pick the time that works best for you. You will get the invitation by email.
          </DialogDescription>
        </DialogHeader>
        {site.calLink ? (
          <div className="h-[70svh] overflow-auto">
            <Suspense fallback={<p className="p-10 text-center text-white/50">Loading calendar…</p>}>
            <Cal
              calLink={site.calLink}
              style={{ width: '100%', height: '100%', overflow: 'auto' }}
              config={{ theme: 'dark', layout: 'month_view' }}
            />
            </Suspense>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 px-6 py-14 text-center">
            <p className="max-w-sm text-white/70">
              Online scheduling is coming soon. For now, email me and we will set up the interview.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent('Interview — Internship (SENA apprenticeship)')}`}
              className="glow-border inline-flex h-12 items-center gap-2 rounded-full bg-white/[0.06] px-5 text-[13px] text-white sm:px-6 sm:text-sm"
            >
              <Mail className="size-4" strokeWidth={1.75} /> {site.email}
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
