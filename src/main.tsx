import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Publicado: la página ya viene dibujada en el HTML (scripts/prerender.mjs) y React solo la activa.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
