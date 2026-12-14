import { useFx } from '@/hooks/use-fx'

/**
 * Cuadrícula arquitectónica (secciones 04 y 05) con luz cian y ámbar a los lados.
 * Escritorio: las celdas se encienden detrás del cursor. Celular: la misma cuadrícula, quieta.
 * Las luces son degradados (no desenfoques): se ven igual y no frenan el scroll.
 */
export function GridBackdrop() {
  const fx = useFx()
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_40%,transparent_100%)]">
        {fx ? (
          <fx.CursorGrid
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
          />
        ) : (
          <div className="grid-still absolute inset-0" />
        )}
      </div>
      <div className="fine:animate-drift-a absolute top-1/2 left-[-12%] h-[80%] w-[62%] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(8,145,178,0.28),rgba(8,145,178,0.12)_50%,transparent)]" />
      <div className="fine:animate-drift-b absolute top-1/2 right-[-12%] h-[80%] w-[62%] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(245,158,11,0.23),rgba(245,158,11,0.1)_50%,transparent)]" />
    </div>
  )
}
