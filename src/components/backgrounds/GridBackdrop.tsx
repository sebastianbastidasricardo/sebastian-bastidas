import CursorGrid from '@/components/reactbits/CursorGrid'
import { useLiteMotion } from '@/hooks/use-lite-motion'

/**
 * Cuadrícula arquitectónica (secciones 03 y 04):
 * las celdas se encienden en cian detrás del cursor, laten al hacer clic
 * y respiran solas (ambient); la luz cian/ámbar deriva lentamente.
 */
export function GridBackdrop() {
  const lite = useLiteMotion()
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_40%,transparent_100%)]">
        <CursorGrid
          cellSize={54}
          color="#22D3EE"
          gridColor="#FFFFFF"
          gridOpacity={0.075}
          fillOpacity={0.12}
          maxOpacity={0.9}
          radius={200}
          spotlight={0.55}
          ambient={0.55}
          cellRadius={5}
          cellGap={2}
          fadeDuration={900}
          edgeFade={0.15}
          dpr={lite ? 1 : undefined}
        />
      </div>
      <div className="animate-drift-a absolute top-1/2 left-[2%] h-[55%] w-[34%] -translate-y-1/2 rounded-full bg-cyan-glow/30 blur-[110px]" />
      <div className="animate-drift-b absolute top-1/2 right-[2%] h-[55%] w-[34%] -translate-y-1/2 rounded-full bg-amber-glow/25 blur-[110px]" />
      <div className="animate-drift-c absolute top-1/2 left-1/2 h-[40%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-glow/15 blur-[90px]" />
    </div>
  )
}
