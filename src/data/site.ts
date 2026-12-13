/**
 * Contenido central del portafolio.
 * Los valores marcados como PENDIENTE se reemplazan cuando estén disponibles.
 */

export const site = {
  name: 'Sebastian Bastidas',
  fullName: 'Sebastian Bastidas Ricardo',
  email: 'sebastianbastidasricardo@gmail.com',
  github: 'https://github.com/sebastianbastidasricardo',
  linkedin: 'https://www.linkedin.com/in/sebastianbastidas-software/',
  /** Copia pública del CV, sin teléfono. */
  cv: '/cv/sebastian-bastidas-cv.pdf',
  /** PENDIENTE: usuario/evento de Cal.com, p. ej. "sebastianbastidas/entrevista". */
  calLink: '',
  /** Certificado de inglés C1. */
  englishCert: 'https://cert.efset.org/en/JbVz9b',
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
  { id: 'microsoft', institution: 'Microsoft', title: 'Microsoft Applied Skills: Develop an agent with integrated tools', year: 2026, verifyUrl: 'https://learn.microsoft.com/es-es/users/sebastianbastidas-2708/credentials/69504225370c0f70' },
  { id: 'javeriana', institution: 'Pontificia Universidad Javeriana', title: 'Gestión ágil de proyectos', year: 2026, verifyUrl: 'https://courses.edx.org/certificates/f3609c9b900245aeaf346db04e8bfd19' },
  { id: 'unesco', institution: 'UNESCO', title: 'Artificial Intelligence and the Rule of Law', year: 2026, verifyUrl: 'https://drive.google.com/file/d/1IY7bQ4pH0-sg8tu0PNpAOwsKlEXwuZgb/view' },
  { id: 'worldquant', institution: 'WorldQuant University', title: 'Deep Learning Lab / Applied Data Science', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'helsinki', institution: 'University of Helsinki', title: 'Full Stack Open', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'sena', institution: 'SENA', title: 'Tecnólogo en Análisis y Desarrollo de Software', year: 2026, verifyUrl: '', inProgress: true },
]

export interface Project {
  id: 'sata' | 'juventudes' | 'forja'
  title: string
  description: string
  image: { src: string; alt: string; caption?: string }
  problem: string
  work: string[]
  result: string
  tech: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'sata',
    title: 'SATA',
    description:
      'Aplicación web que vigila la temperatura y la humedad del cultivo y avisa cuando hay riesgo de botrytis. Pensada para la floricultura colombiana, del estudio de mercado a la demo.',
    image: { src: '/projects/sata.webp', alt: 'Aplicación web SATA con temperatura y humedad de tres cultivos' },
    problem: 'En los cultivos de flores, el moho gris (botrytis) suele detectarse cuando el daño ya ocurrió.',
    work: [
      'Construí un panel que muestra la temperatura y la humedad de cada cultivo, diseñado para sensores LoRaWAN y probado con datos simulados.',
      'Programé un motor de reglas que detecta condiciones de riesgo de botrytis y de heladas.',
      'Sumé alertas por Telegram, reportes por correo y un asistente con Gemini.',
    ],
    result: 'Una demo funcional que nació de un estudio de mercado del sector.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini', 'LoRaWAN'],
    links: [
      { label: 'Conocer SATA', href: 'https://sata-landing.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/sata-aapp-ai' },
    ],
  },
  {
    // Proyecto estrella: va al centro (tarjeta destacada)
    id: 'juventudes',
    title: 'Juventudes Cali',
    description:
      'App que caracteriza y certifica jóvenes, con agentes que cruzan cada semana datos del DANE e ICETEX. Automatizó el 50% de la investigación del equipo.',
    image: { src: '/projects/juventudes.webp', alt: 'Dos pantallas del registro de jóvenes en el celular' },
    problem: 'El equipo registraba a los jóvenes en papel y dedicaba mucho tiempo a investigar datos, eventos y propuestas.',
    work: [
      'Propuse y construí la app de registro, pensada para el celular.',
      'Agregué la autorización digital de acudientes y certificados verificables con código QR.',
      'Creé agentes de IA que analizan datos públicos y apoyan las propuestas del programa.',
    ],
    result: 'Se probó con 100 jóvenes y se aprobó para llegar a 2.000. Los agentes automatizaron el 50% de la investigación.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers'],
    links: [
      { label: 'Ver app', href: 'https://miravecaliesdetodos.pages.dev' },
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/juventudesmiracali' },
    ],
  },
  {
    id: 'forja',
    title: 'Agentes con Forja',
    description:
      'Agentes de IA que atienden y venden por WhatsApp, Instagram y Facebook, construidos con Forja, el framework de la comunidad Horizontes IA.',
    image: {
      src: '/projects/forja.webp',
      alt: 'Panel de conversaciones de un agente creado con Forja',
      caption: 'Panel con datos de ejemplo.',
    },
    problem: 'Un negocio no siempre alcanza a responder a tiempo los mensajes de sus clientes.',
    work: [
      'Configuré y desplegué agentes con Forja, el framework de la comunidad Horizontes IA.',
      'Los conecté a WhatsApp, Instagram y Messenger con Meta for Developers.',
      'Responden preguntas, califican prospectos y agendan reuniones.',
    ],
    result: 'Agentes en Cloudflare Workers que pasan la conversación a una persona cuando hace falta.',
    tech: ['TypeScript', 'Cloudflare Workers', 'Hono', 'Meta for Developers', 'OpenAI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/forja-sebastian-bastidas---ZETTA' },
      { label: 'Conocer Forja', href: 'https://forjabots.com' },
    ],
  },
]

export type ToolIcon =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'shadcn'
  | 'html5'
  | 'css3'
  | 'sass'
  | 'toolcalling'
  | 'meta'
  | 'whatsapp'
  | 'telegram'
  | 'node'
  | 'postgresql'
  | 'supabase'
  | 'express'
  | 'rest'
  | 'cloudflare'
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
      { label: 'HTML5', icon: 'html5' },
      { label: 'CSS3', icon: 'css3', joinPrev: true },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'React', icon: 'react' },
      { label: 'Tailwind CSS', icon: 'tailwind' },
      { label: 'SASS', icon: 'sass', joinPrev: true },
      { label: 'shadcn/ui', icon: 'shadcn' },
    ],
  },
  {
    index: '02',
    title: 'AI Agents & Omnicanal',
    tools: [
      { label: 'Microsoft Foundry (Azure)', icon: 'azure' },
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
      { label: 'Express', icon: 'express', joinPrev: true },
      { label: 'REST APIs', icon: 'rest' },
      { label: 'PostgreSQL', icon: 'postgresql' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Vercel', icon: 'vercel', joinPrev: true },
      { label: 'Cloudflare Workers', icon: 'cloudflare' },
      { label: 'Git & Scrum', icon: 'git' },
    ],
  },
]
