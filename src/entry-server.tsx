import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import App from './App.tsx'

/** Solo se usa al compilar: devuelve el HTML de la página (ver scripts/prerender.mjs). */
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
