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
  | 'harvard'
  | 'worldquant'
  | 'microsoft'
  | 'aws'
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
}

export const credentials: Credential[] = [
  {
    id: 'harvard',
    institution: 'Harvard University',
    title: 'CS50’s Computer Science for Business Professionals & Aspire Leaders Program',
    year: 2026,
    verifyUrl: '',
  },
  // PENDIENTE: títulos oficiales y enlaces de verificación de las demás credenciales.
  { id: 'worldquant', institution: 'WorldQuant University', title: 'Credencial WorldQuant University', year: 2026, verifyUrl: '' },
  { id: 'microsoft', institution: 'Microsoft', title: 'Credencial Microsoft', year: 2026, verifyUrl: '' },
  { id: 'aws', institution: 'Amazon Web Services', title: 'Credencial AWS', year: 2026, verifyUrl: '' },
  { id: 'helsinki', institution: 'University of Helsinki', title: 'Credencial University of Helsinki', year: 2026, verifyUrl: '' },
  { id: 'javeriana', institution: 'Pontificia Universidad Javeriana', title: 'Credencial Pontificia Universidad Javeriana', year: 2026, verifyUrl: '' },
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
    title: 'Forja',
    description:
      'Framework de chatbots y agentes de IA que venden por las redes sociales de cada empresa en Meta: WhatsApp, Instagram y Facebook.',
    href: '',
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
  | 'python'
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
      { label: 'Deep Learning / Python', icon: 'python' },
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
