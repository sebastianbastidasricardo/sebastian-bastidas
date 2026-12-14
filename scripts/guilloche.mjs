// Dibuja las rosetas de líneas finas (como las de los diplomas) que van detrás de cada credencial.
// Uso: node scripts/guilloche.mjs
import { writeFileSync } from 'node:fs'

const LINES = 14
const STEPS = 8 // puntos por pétalo

function rosette(petals) {
  let paths = ''
  for (let j = 0; j < LINES; j++) {
    const n = petals * STEPS
    const at = (i) => {
      const t = (i / n) * Math.PI * 2
      const r = 480 + j * 22 + (136 - j * 4) * Math.sin(petals * t + j * 0.19)
      return [800 + r * Math.cos(t), 800 + r * Math.sin(t)]
    }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    // Coordenadas enteras y relativas: el archivo pesa la mitad
    let [x, y] = mid(at(n - 1), at(0)).map(Math.round)
    let d = `M${x} ${y}q`
    for (let i = 0; i < n; i++) {
      const c = at(i).map(Math.round)
      const e = mid(at(i), at(i + 1)).map(Math.round)
      d += `${i ? ' ' : ''}${c[0] - x} ${c[1] - y} ${e[0] - x} ${e[1] - y}`.replaceAll(' -', '-')
      ;[x, y] = e
    }
    paths += `<path d="${d}"/>`
  }
  // El degradado desvanece las líneas hacia afuera sin usar máscaras, que son pesadas en celular
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1600"><defs><radialGradient id="f" gradientUnits="userSpaceOnUse" cx="800" cy="800" r="800"><stop offset=".45" stop-color="#fff" stop-opacity=".11"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><g fill="none" stroke="url(#f)" stroke-width="2.4">${paths}</g></svg>`
}

for (const petals of [9, 12, 15]) writeFileSync(`public/images/fx/guilloche-${petals}.svg`, rosette(petals))
