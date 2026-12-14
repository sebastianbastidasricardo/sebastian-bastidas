import { useSyncExternalStore } from 'react'

/** Mouse y pantalla mediana o grande. Debe coincidir con la variante `fine:` de index.css. */
const FINE_QUERY = '(pointer: fine) and (min-width: 768px)'

type Fx = typeof import('@/components/fx')

let fx: Fx | null = null
let requested = false
const listeners = new Set<() => void>()

/** Descarga los efectos de escritorio una sola vez, cuando el navegador queda libre. */
function request() {
  if (requested || !window.matchMedia(FINE_QUERY).matches) return
  requested = true
  const load = () =>
    import('@/components/fx').then((m) => {
      fx = m
      listeners.forEach((l) => l())
    })
  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 1200 })
  else setTimeout(load, 200)
}

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(FINE_QUERY)
  const onChange = () => {
    request()
    cb()
  }
  listeners.add(cb)
  mq.addEventListener('change', onChange)
  request()
  return () => {
    listeners.delete(cb)
    mq.removeEventListener('change', onChange)
  }
}

/** Efectos con mouse (WebGL, relieve 3D, imán). `null` en celular y hasta que terminan de cargar. */
export function useFx() {
  return useSyncExternalStore(
    subscribe,
    () => (fx && window.matchMedia(FINE_QUERY).matches ? fx : null),
    () => null,
  )
}
