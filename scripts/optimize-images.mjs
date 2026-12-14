// Genera versiones WebP/AVIF optimizadas del retrato.
// Uso: npm run images
import sharp from 'sharp'

const src = 'public/images/sebastian-hero.png'
const sizes = [640, 800, 1024]

for (const w of sizes) {
  const base = `public/images/sebastian-hero-${w}`
  await sharp(src).resize(w).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(`${base}.webp`)
  await sharp(src).resize(w).avif({ quality: 55, effort: 6 }).toFile(`${base}.avif`)
}
console.log('Listo:', sizes.map((w) => `sebastian-hero-${w}.{webp,avif}`).join(', '))
