/**
 * Contenido central del portafolio.
 * Los valores marcados como PENDIENTE se reemplazan cuando estén disponibles.
 */

export const site = {
  name: 'Sebastián Bastidas',
  fullName: 'Sebastián Bastidas Ricardo',
  email: 'sebastianbastidasricardo@gmail.com',
  github: 'https://github.com/sebastianbastidasricardo',
  linkedin: 'https://www.linkedin.com/in/sebastianbastidas-software/',
  /** PENDIENTE: subir el PDF a public/cv/ con este nombre. */
  cv: '/cv/sebastian-bastidas-cv.pdf',
  /** PENDIENTE: usuario/evento de Cal.com, p. ej. "sebastianbastidas/entrevista". */
  calLink: '',
  photo: '/images/sebastian-hero.png',
  availability: 'Ene 2027',
} as const

export type InstitutionId =
  | 'worldquant'
  | 'microsoft'
  | 'helsinki'
  | 'javeriana'
  | 'unesco'
  | 'sena'

export interface Credential {
  id: InstitutionId
  institution: string
  /** Título oficial de la credencial. */
  title: string
  year: number
  /** URL de verificación. Vacío = pendiente. */
  verifyUrl: string
  /** Formación sin terminar: se muestra "En curso" en lugar del sello. */
  inProgress?: boolean
}

export const credentials: Credential[] = [
  // PENDIENTE: títulos de UNESCO y SENA, y enlaces de verificación.
  { id: 'worldquant', institution: 'WorldQuant University', title: 'Deep Learning Lab / Applied Data Science', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'microsoft', institution: 'Microsoft', title: 'Microsoft Applied Skills: Develop an agent with integrated tools', year: 2026, verifyUrl: '' },
  { id: 'helsinki', institution: 'University of Helsinki', title: 'Full Stack Open', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'javeriana', institution: 'Pontificia Universidad Javeriana', title: 'Agile Project Management', year: 2026, verifyUrl: '' },
  { id: 'unesco', institution: 'UNESCO', title: 'Credencial UNESCO', year: 2026, verifyUrl: '' },
  { id: 'sena', institution: 'SENA', title: 'Credencial SENA', year: 2026, verifyUrl: '' },
]

export interface Project {
  id: 'sata' | 'juventudes' | 'forja'
  title: string
  description: string
  /** PENDIENTE: enlace del caso de estudio / repositorio. */
  href: string
}

export const projects: Project[] = [
  {
    id: 'sata',
    title: 'SATA',
    description:
      'Sensores IoT con LoRaWAN y agentes de IA que predicen enfermedades como la botrytis en la floricultura colombiana. Del estudio de mercado a la demo.',
    href: '',
  },
  {
    // Proyecto estrella: va al centro (tarjeta destacada)
    id: 'juventudes',
    title: 'Juventudes Cali',
    description:
      'App que caracteriza y certifica jóvenes, con agentes que cruzan cada semana datos del DANE e ICETEX. Automatizó el 50% del trabajo del equipo.',
    href: '',
  },
  {
    id: 'forja',
    title: 'Agentes con Forja',
    description:
      'Agentes de IA que atienden y venden por WhatsApp, Instagram y Facebook, construidos con Forja, el framework de la comunidad Horizontes IA.',
    href: 'https://forjabots.com',
  },
]

export type ToolIcon =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'shadcn'
  | 'reactbits'
  | 'html5'
  | 'cli'
  | 'toolcalling'
  | 'meta'
  | 'whatsapp'
  | 'telegram'
  | 'node'
  | 'postgresql'
  | 'supabase'
  | 'aws'
  | 'azure'
  | 'vercel'
  | 'git'

export interface StackGroup {
  index: string
  title: string
  /** `joinPrev`: comparte fila con el pill anterior. */
  tools: { label: string; icon: ToolIcon; joinPrev?: boolean }[]
}

export const stack: StackGroup[] = [
  {
    index: '01',
    title: 'Frontend & UI',
    tools: [
      { label: 'React', icon: 'react' },
      { label: 'JavaScript', icon: 'javascript', joinPrev: true },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Tailwind CSS', icon: 'tailwind' },
      { label: 'shadcn/ui', icon: 'shadcn' },
      { label: 'ReactBits', icon: 'reactbits' },
      { label: 'HTML5 / CSS3', icon: 'html5' },
    ],
  },
  {
    index: '02',
    title: 'AI Agents & Omnicanal',
    tools: [
      { label: 'CLI Frameworks', icon: 'cli' },
      { label: 'Tool Calling / LLMs', icon: 'toolcalling' },
      { label: 'Meta Business', icon: 'meta' },
      { label: 'WhatsApp API', icon: 'whatsapp' },
      { label: 'Telegram API', icon: 'telegram' },
    ],
  },
  {
    index: '03',
    title: 'Backend, Cloud & Ágil',
    tools: [
      { label: 'Node.js', icon: 'node' },
      { label: 'PostgreSQL', icon: 'postgresql' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'AWS', icon: 'aws', joinPrev: true },
      { label: 'Microsoft Azure', icon: 'azure' },
      { label: 'Vercel', icon: 'vercel' },
      { label: 'Git & Scrum', icon: 'git' },
    ],
  },
]
