import { useSyncExternalStore } from 'react'

/** Dispositivos táctiles o pantallas pequeñas: shaders a menor resolución y sin seguir el cursor. */
const query = '(pointer: coarse), (max-width: 767px)'

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(query)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function useLiteMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}
