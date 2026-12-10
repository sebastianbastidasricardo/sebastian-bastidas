import type { InstitutionId } from '@/data/site'

/**
 * Marcas tipográficas monocromáticas (blanco) para la cuadrícula de credenciales.
 * Para usar el logo oficial, coloca un SVG blanco en public/logos/<id>.svg
 * y define `logoSrc` en el mapa de abajo.
 */
const logoSrc: Partial<Record<InstitutionId, string>> = {}

export function InstitutionMark({ id }: { id: InstitutionId }) {
  const src = logoSrc[id]
  if (src) return <img src={src} alt="" className="max-h-24 w-auto max-w-[80%]" />

  switch (id) {
    case 'harvard':
      return (
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 40 46" className="h-12 w-auto" aria-hidden="true">
            <path d="M2 2h36v20c0 11-8 18-18 22C10 40 2 33 2 22z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M8 9h11v8H8zM21 9h11v8H21zM12 21h16v8H12z" fill="currentColor" opacity=".85" />
          </svg>
          <div className="font-serif leading-none">
            <div className="text-[30px] tracking-[0.02em]">HARVARD</div>
            <div className="mt-1 text-center text-[15px] tracking-[0.18em]">UNIVERSITY</div>
          </div>
        </div>
      )
    case 'worldquant':
      return (
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 48 48" className="h-9 w-auto shrink-0 sm:h-12" aria-hidden="true">
            <circle cx="22" cy="22" r="17" fill="none" stroke="currentColor" strokeWidth="5" />
            <circle cx="22" cy="22" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.5 22h17M22 13.5c-3.5 4.5-3.5 12.5 0 17M22 13.5c3.5 4.5 3.5 12.5 0 17" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M32 32l11 11" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div className="text-[15px] font-bold uppercase leading-[1.05] tracking-wide sm:text-[21px]">
            WorldQuant
            <br />
            University
          </div>
        </div>
      )
    case 'microsoft':
      return (
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 23 23" className="size-10" aria-hidden="true" fill="currentColor">
            <path d="M1 1h10v10H1zM12 1h10v10H12zM1 12h10v10H1zM12 12h10v10H12z" />
          </svg>
          <span className="text-[34px] font-semibold tracking-[-0.02em]">Microsoft</span>
        </div>
      )
    case 'aws':
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-[56px] font-semibold tracking-[-0.04em]">aws</span>
          <svg viewBox="0 0 120 24" className="-mt-2 h-6 w-32" aria-hidden="true">
            <path d="M6 6c30 18 76 18 104 2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <path d="M100 3l12 4-6 11" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )
    case 'helsinki':
      return (
        <div className="flex flex-col items-center gap-3">
          <svg viewBox="0 0 80 64" className="h-16 w-auto" aria-hidden="true" fill="currentColor">
            <path d="M40 4c-4 10-14 12-22 8 4 8 2 14-6 18 9 0 14 4 16 12 4-6 8-8 12-8s8 2 12 8c2-8 7-12 16-12-8-4-10-10-6-18-8 4-18 2-22-8z" />
            <rect x="37" y="44" width="6" height="18" />
          </svg>
          <span className="text-[19px] font-bold uppercase tracking-wide">University of Helsinki</span>
        </div>
      )
    case 'javeriana':
      return (
        <div className="flex flex-col items-center text-center font-serif leading-none">
          <svg viewBox="0 0 60 60" className="mb-2 h-16 w-auto" aria-hidden="true">
            <path d="M14 18h32v20c0 9-7 15-16 18-9-3-16-9-16-18z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M30 4l4 8h-8zM20 10h20" stroke="currentColor" strokeWidth="2" fill="currentColor" />
            <path d="M22 26h16M22 33h16M30 22v26" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span className="text-[12px] tracking-[0.06em]">PONTIFICIA UNIVERSIDAD</span>
          <span className="mt-1 text-[28px] tracking-[0.04em]">JAVERIANA</span>
          <span className="mt-1 border-t border-current px-4 pt-0.5 text-[8px] tracking-[0.2em]">1854</span>
        </div>
      )
    case 'unesco':
      return (
        <svg viewBox="0 0 160 120" className="h-28 w-auto" aria-hidden="true" fill="currentColor">
          <path d="M80 4l70 26H10z" />
          <rect x="18" y="34" width="124" height="5" />
          <text x="80" y="96" textAnchor="middle" fontSize="54" fontWeight="500" textLength="128" lengthAdjust="spacingAndGlyphs" fontFamily="Inter, sans-serif" transform="translate(0 -30) scale(1 1.3)">
            UNESCO
          </text>
          <rect x="10" y="104" width="140" height="5" />
          <rect x="4" y="112" width="152" height="5" />
        </svg>
      )
    case 'sena':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-auto" aria-hidden="true" fill="currentColor">
          <circle cx="60" cy="12" r="11" />
          <text x="60" y="50" textAnchor="middle" fontSize="30" fontWeight="800" fontFamily="Inter, sans-serif">
            SENA
          </text>
          <path d="M20 58h80M30 58l30 34 30-34M60 92L36 116M60 92l24 24" fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" />
        </svg>
      )
  }
}
