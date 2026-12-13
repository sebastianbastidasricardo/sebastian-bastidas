import type { CallChipIcon } from '@/components/reactbits/CallChip'
import { credentials, projects, site, stack } from '@/data/site'

/**
 * Respuestas locales del agente (sin backend).
 * Para conectarlo a un LLM real, reemplaza `answer()` por una llamada a tu API
 * manteniendo la forma de `AgentReply` (los pasos y herramientas pueden venir
 * del propio modelo vía tool calling).
 */

export interface AgentTool {
  name: string
  argument: string
  icon: CallChipIcon
  /** Duración estimada de la herramienta (ms), para la barra de progreso. */
  ms: number
}

export interface AgentReply {
  text: string
  steps: string[]
  tools: AgentTool[]
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const credentialList = (inProgress: boolean) =>
  credentials
    .filter((c) => !!c.inProgress === inProgress)
    .map((c) => `• ${c.institution}: ${c.title}`)
    .join('\n')

const rules: { test: RegExp; reply: () => AgentReply }[] = [
  {
    test: /(disponib|cuando|inicio|empez|sena|aprendiz|contrato|practica)/,
    reply: () => ({
      steps: ['Identifico la pregunta: disponibilidad', 'Consulto el calendario de contratación'],
      tools: [{ name: 'consultar_agenda', argument: 'contrato SENA', icon: 'search', ms: 900 }],
      text: 'Sebastian está disponible para un Contrato de Aprendizaje SENA con inicio en enero de 2027, en modalidad remota, híbrida o presencial, desde Cali.',
    }),
  },
  {
    test: /(aprend|falla|fallo|error|frustr|bloque|hobby|hobbies|tiempo libre|fuera del codigo|deporte|pasatiempo|gym|gimnasio|equipo de trabajo|en equipo|habilidades blandas|soft skill|como es el|como es el)/,
    reply: () => ({
      steps: ['Leo su perfil', 'Resumo cómo aprende y cómo trabaja'],
      tools: [{ name: 'leer_archivo', argument: 'sobre-mi.md', icon: 'file', ms: 800 }],
      text: 'Aprende con problemas reales: para SATA se retó a entender desde cero IoT y LoRaWAN, hizo un estudio de mercado y construyó una demo funcional. Cuando algo no funciona, se detiene y descansa; con la cabeza tranquila encuentra la salida. Fuera del código entrena pesas, sale a trotar y apoya como voluntario en eventos y fundaciones para jóvenes. Busca un equipo con más experiencia: cree que en la era de la IA lo que más diferencia a un profesional es cómo trabaja con los demás.',
    }),
  },
  {
    test: /(quien es|quién es|sobre el|sobre él|estudia|sena|ingles|inglés|english|personal|motiva)/,
    reply: () => ({
      steps: ['Leo su perfil', 'Resumo formación, motivación e inglés'],
      tools: [{ name: 'leer_archivo', argument: 'sobre-mi.md', icon: 'file', ms: 800 }],
      text: 'Sebastian estudia Análisis y Desarrollo de Software en el SENA, en Cali, y está terminando la etapa lectiva. Lo que más lo motiva es resolver problemas reales: como voluntario propuso y construyó la plataforma y los agentes que hoy hacen la mitad de la investigación de un programa juvenil. Tiene inglés C1 (EF SET) y busca su práctica para enero de 2027.',
    }),
  },
  {
    test: /(proyecto|sata|juventud|forja|botrytis|flor|cali|produccion|portafolio)/,
    reply: () => ({
      steps: ['Busco sus proyectos principales', 'Resumo problema, solución e impacto de cada uno'],
      tools: [{ name: 'buscar_proyectos', argument: 'destacados = 3', icon: 'search', ms: 1100 }],
      text: 'Sus 3 proyectos principales:\n' + projects.map((p) => `• ${p.title}: ${p.description}`).join('\n'),
    }),
  },
  {
    test: /(stack|tecnolog|herramient|react|typescript|node|cloud|azure|foundry|backend|frontend)/,
    reply: () => ({
      steps: ['Leo el stack técnico', 'Agrupo por frontend, agentes y cloud'],
      tools: [{ name: 'leer_archivo', argument: 'stack.json', icon: 'file', ms: 800 }],
      text: stack.map((g) => `• ${g.title}: ${g.tools.map((t) => t.label).join(', ')}`).join('\n'),
    }),
  },
  {
    test: /(agente|\bia\b|\bai\b|llm|whatsapp|telegram|meta|instagram|bot)/,
    reply: () => ({
      steps: ['Reviso experiencia en agentes de IA', 'Verifico integraciones omnicanal'],
      tools: [
        { name: 'buscar_proyectos', argument: 'tag = agentes', icon: 'search', ms: 900 },
        { name: 'leer_archivo', argument: 'integraciones.md', icon: 'file', ms: 700 },
      ],
      text: 'Construye agentes de IA que resuelven problemas reales: agentes que analizan datos públicos (DANE, ICETEX) cada semana para un programa juvenil en Cali, un asistente con Gemini para SATA, su aplicación de alertas para cultivos, y agentes de venta para WhatsApp, Instagram y Facebook construidos con Forja, el framework de la comunidad Horizontes IA (forjabots.com).',
    }),
  },
  {
    test: /(credencial|certific|estudi|formacion|universidad|curso)/,
    reply: () => ({
      steps: ['Consulto credenciales verificables', 'Ordeno por institución'],
      tools: [{ name: 'verificar_credenciales', argument: `${credentials.length} registros`, icon: 'search', ms: 1000 }],
      text: `Credenciales obtenidas:\n${credentialList(false)}\nEn curso:\n${credentialList(true)}`,
    }),
  },
  {
    test: /(contact|correo|email|mail|entrevista|agenda|reunion|llamada)/,
    reply: () => ({
      steps: ['Preparo los datos de contacto'],
      tools: [{ name: 'obtener_contacto', argument: 'canal preferido', icon: 'terminal', ms: 600 }],
      text: `Puedes escribirle a ${site.email} o usar el botón “Agendar entrevista” al final de la página.`,
    }),
  },
  {
    test: /(github|linkedin|cv|hoja de vida|curriculum)/,
    reply: () => ({
      steps: ['Busco perfiles públicos'],
      tools: [{ name: 'obtener_enlaces', argument: 'github, linkedin', icon: 'terminal', ms: 600 }],
      text: `GitHub: ${site.github}\nLinkedIn: ${site.linkedin}\nEl CV en PDF está en el menú superior.`,
    }),
  },
  {
    test: /(hola|buenas|hey|saludos)/,
    reply: () => ({
      steps: ['Saludo y ofrezco temas'],
      tools: [],
      text: `¡Hola! Soy el agente de ${site.name}. Puedo contarte sobre sus proyectos, stack, credenciales o disponibilidad. ¿Qué te interesa?`,
    }),
  },
]

export function answer(question: string): AgentReply {
  const q = normalize(question)
  const hit = rules.find((r) => r.test.test(q))
  return (
    hit?.reply() ?? {
      steps: ['No encuentro un tema exacto', 'Sugiero los temas disponibles'],
      tools: [],
      text: `Buena pregunta. Puedo hablarte de proyectos, stack técnico, credenciales o disponibilidad. Para algo más específico, escríbele directamente a ${site.email}.`,
    }
  )
}

export const suggestions = [
  '¿Quién es Sebastian?',
  '¿Cuáles son sus proyectos principales?',
  '¿Cuál es su stack?',
  '¿Cómo lo contacto?',
]
