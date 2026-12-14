// Dibuja la página en el HTML al compilar: el visitante la ve antes de que llegue el JavaScript.
// Lo ejecuta `npm run build`.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('dist/index.html no tiene el marcador <!--app-->')
writeFileSync('dist/index.html', html.replace('<!--app-->', () => render()))
rmSync('dist-ssr', { recursive: true, force: true })
console.log('Página prerenderizada en dist/index.html')
