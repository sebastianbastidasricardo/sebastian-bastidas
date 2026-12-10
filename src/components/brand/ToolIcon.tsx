import { Atom, Terminal, Wrench } from 'lucide-react'
import {
  siGit,
  siHtml5,
  siJavascript,
  siMeta,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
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
  meta: siMeta,
  whatsapp: siWhatsapp,
  telegram: siTelegram,
  python: siPython,
  node: siNodedotjs,
  postgresql: siPostgresql,
  supabase: siSupabase,
  vercel: siVercel,
  git: siGit,
}

/** Color de marca de cada herramienta (para el hover de los logos monocromos). */
export const brandColor: Partial<Record<ToolIconId, string>> = {
  aws: '#FF9900',
  azure: '#1A9BE8',
  python: '#FFD43B',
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
    case 'reactbits':
      return (
        <span className="grid size-[18px] place-items-center rounded-[5px] bg-carbon text-[#61DAFB]" aria-hidden="true">
          <Atom className="size-3" strokeWidth={2.2} />
        </span>
      )
    case 'cli':
      return (
        <span className="grid size-[18px] place-items-center rounded-[5px] bg-carbon text-white" aria-hidden="true">
          <Terminal className="size-3" strokeWidth={2.4} />
        </span>
      )
    case 'toolcalling':
      return <Wrench className={`${className} text-zinc-500`} strokeWidth={2} aria-hidden="true" />
    case 'aws':
      if (mono) {
        return (
          <svg viewBox="0 0 40 24" className={className} style={{ width: 'auto' }} aria-hidden="true" fill="currentColor">
            <text x="20" y="14" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Inter, Arial, sans-serif" letterSpacing="-0.5">
              aws
            </text>
            <path d="M6 17.2c8.4 4.6 19.6 4.6 27.4 0l.9 1.1c-8.3 5-20.6 5-29.2 0z" />
            <path d="M31.2 15.6l4.6.6-1.6 4.2-.9-.5 1-2.6-3.2-.5z" />
          </svg>
        )
      }
      return (
        <span className="text-[10px] font-bold leading-none tracking-tight text-[#232F3E]" aria-hidden="true">
          aws
        </span>
      )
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
