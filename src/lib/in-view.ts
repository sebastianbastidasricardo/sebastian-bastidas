/**
 * Marca con `data-live` las secciones que están en pantalla. Las demás no animan nada en bucle:
 * menos batería, menos memoria de video y scroll más suave en celulares modestos.
 */
export function trackLiveSections() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-live', e.isIntersecting)),
    { rootMargin: '80px 0px' },
  )
  document.querySelectorAll('section[id], footer[id]').forEach((el) => io.observe(el))
  return () => io.disconnect()
}

/** Marca `data-in` la primera vez que el elemento entra en pantalla; el CSS hace la animación. */
export function revealOnce(el: Element, { margin = '0px 0px -12% 0px', amount = 0 } = {}) {
  const io = new IntersectionObserver(
    ([entry]) => {
      // también si ya quedó por encima de la pantalla (al entrar por un enlace con #)
      if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return
      el.setAttribute('data-in', '')
      io.disconnect()
    },
    { rootMargin: margin, threshold: amount },
  )
  io.observe(el)
  return () => io.disconnect()
}
