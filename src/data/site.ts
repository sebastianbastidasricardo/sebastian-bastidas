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
  availability: 'Jan 2027',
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
  /** Formación sin terminar: se muestra "In progress" en lugar del sello. */
  inProgress?: boolean
}

export const credentials: Credential[] = [
  { id: 'microsoft', institution: 'Microsoft', title: 'Microsoft Applied Skills: Develop an agent with integrated tools', year: 2026, verifyUrl: 'https://learn.microsoft.com/en-us/users/sebastianbastidas-2708/credentials/69504225370c0f70' },
  { id: 'javeriana', institution: 'Pontificia Universidad Javeriana', title: 'Agile Project Management', year: 2026, verifyUrl: 'https://courses.edx.org/certificates/f3609c9b900245aeaf346db04e8bfd19' },
  { id: 'unesco', institution: 'UNESCO', title: 'Artificial Intelligence and the Rule of Law', year: 2026, verifyUrl: 'https://drive.google.com/file/d/1IY7bQ4pH0-sg8tu0PNpAOwsKlEXwuZgb/view' },
  { id: 'worldquant', institution: 'WorldQuant University', title: 'Deep Learning Lab / Applied Data Science', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'helsinki', institution: 'University of Helsinki', title: 'Full Stack Open', year: 2026, verifyUrl: '', inProgress: true },
  { id: 'sena', institution: 'SENA', title: 'Technologist in Software Analysis and Development', year: 2026, verifyUrl: '', inProgress: true },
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
      'Web app that tracks temperature and humidity in flower crops and warns growers when there is a risk of botrytis. From market research to a working demo.',
    image: { src: '/projects/sata.webp', alt: 'SATA web app showing temperature and humidity for three crops' },
    problem: 'In flower crops, gray mold (botrytis) is usually found when the damage is already done.',
    work: [
      'Built a dashboard that shows the temperature and humidity of each crop, designed for LoRaWAN sensors and tested with simulated data.',
      'Coded a rules engine that detects risk conditions for botrytis and frost.',
      'Added Telegram alerts, email reports and a chat assistant powered by Gemini.',
    ],
    result: 'A working demo that started with market research in the flower industry.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini', 'LoRaWAN'],
    links: [
      { label: 'Discover SATA', href: 'https://sata-landing.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/sata-aapp-ai' },
    ],
  },
  {
    // Proyecto estrella: va al centro (tarjeta destacada)
    id: 'juventudes',
    title: 'Juventudes Cali',
    description:
      'App that registers and certifies young people, with AI agents that analyze public data every week. It automated 50% of the team’s research.',
    image: { src: '/projects/juventudes.webp', alt: 'Two screens of the youth registration app on a phone' },
    problem: 'The team registered young people on paper and spent a lot of time researching data, events and proposals.',
    work: [
      'Proposed and built the registration app, designed mobile-first.',
      'Added digital consent for parents and guardians, and certificates that can be verified with a QR code.',
      'Created AI agents that cross-check public data from DANE and ICETEX and support the program’s proposals.',
    ],
    result: 'Tested with 100 young people and approved for a projected 2,000. The agents automated 50% of the research.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers'],
    links: [
      { label: 'View app', href: 'https://miravecaliesdetodos.pages.dev' },
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/juventudesmiracali' },
    ],
  },
  {
    id: 'forja',
    title: 'AI Agents with Forja',
    description:
      'AI agents that answer customers and sell on WhatsApp, Instagram and Facebook. Built with Forja, a framework by Horizontes IA.',
    image: {
      src: '/projects/forja.webp',
      alt: 'Conversation dashboard of an agent built with Forja',
      caption: 'Dashboard with sample data (in Spanish).',
    },
    problem: 'Businesses often cannot reply to customer messages in time.',
    work: [
      'Set up and deployed agents with Forja, the framework by the Horizontes IA community.',
      'Connected them to WhatsApp, Instagram and Messenger with Meta for Developers.',
      'They answer questions, qualify leads and book meetings.',
    ],
    result: 'Agents running on Cloudflare Workers that hand the conversation over to a person when needed.',
    tech: ['TypeScript', 'Cloudflare Workers', 'Hono', 'Meta for Developers', 'OpenAI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sebastianbastidasricardo/forja-sebastian-bastidas---ZETTA' },
      { label: 'Discover Forja', href: 'https://forjabots.com' },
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
    title: 'AI Agents & Omnichannel',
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
    title: 'Backend, Cloud & Agile',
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
