import { Braces, Wrench } from 'lucide-react'
import {
  siCloudflareworkers,
  siCss,
  siExpress,
  siGit,
  siHtml5,
  siJavascript,
  siMeta,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSass,
  siShadcnui,
  siSupabase,
  siTailwindcss,
  siTelegram,
  siTypescript,
  siVercel,
  siWhatsapp,
  type SimpleIcon,
} from 'simple-icons'

import type { ToolIcon as ToolIconId } from '@/data/site'

const simple: Partial<Record<ToolIconId, SimpleIcon>> = {
  react: siReact,
  typescript: siTypescript,
  javascript: siJavascript,
  tailwind: siTailwindcss,
  shadcn: siShadcnui,
  html5: siHtml5,
  css3: siCss,
  sass: siSass,
  express: siExpress,
  cloudflare: siCloudflareworkers,
  meta: siMeta,
  whatsapp: siWhatsapp,
  telegram: siTelegram,
  node: siNodedotjs,
  postgresql: siPostgresql,
  supabase: siSupabase,
  vercel: siVercel,
  git: siGit,
}

/** Color de marca de cada herramienta (para el hover de los logos monocromos). */
export const brandColor: Partial<Record<ToolIconId, string>> = {
  azure: '#1A9BE8',
}

export function ToolIcon({
  icon,
  className = 'size-4',
  mono = false,
}: {
  icon: ToolIconId
  className?: string
  /** Pinta el logo con currentColor (blanco en el hero). */
  mono?: boolean
}) {
  const si = simple[icon]
  if (si) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={mono ? 'currentColor' : `#${si.hex}`}>
        <path d={si.path} />
      </svg>
    )
  }

  switch (icon) {
    case 'toolcalling':
      return <Wrench className={`${className} text-zinc-500`} strokeWidth={2} aria-hidden="true" />
    case 'rest':
      return <Braces className={`${className} text-zinc-500`} strokeWidth={2} aria-hidden="true" />
    case 'azure':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M9.1 2.5h5.4L8.9 21.5H3.3z" fill={mono ? 'currentColor' : '#0078D4'} />
          <path d="M15.4 6.8l5.3 14.7h-10l6.1-1.9-3.7-4.5z" fill={mono ? 'currentColor' : '#1A9BE8'} opacity={mono ? 0.75 : 1} />
        </svg>
      )
    default:
      return null
  }
}
