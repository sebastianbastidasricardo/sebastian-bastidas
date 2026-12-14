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

// Las preguntas se reconocen en inglés y en español; las respuestas van en inglés, como el sitio.
const rules: { test: RegExp; reply: () => AgentReply }[] = [
  {
    test: /(availab|\bwhen\b|start date|can he start|internship|intern\b|apprentic|contract|\bhire|hiring|remote|on-?site|hybrid|disponib|cuando|inicio|empez|aprendiz|practica)/,
    reply: () => ({
      steps: ['Topic found: availability', 'Checking the start date'],
      tools: [{ name: 'check_calendar', argument: 'internship', icon: 'search', ms: 900 }],
      text: 'Sebastian is available for an internship (SENA apprenticeship contract, "Contrato de Aprendizaje" in Colombia) starting in January 2027. He can work remote, hybrid or on-site from Cali.',
    }),
  },
  {
    test: /(\blearns?\b|fail|mistake|frustrat|stuck|hobb|free time|outside (of )?(work|code)|sport|\bgym\b|teamwork|in a team|soft skill|strength|work style|aprend|falla|fallo|error|bloque|tiempo libre|deporte|pasatiempo|gimnasio|en equipo|habilidades blandas|como es el)/,
    reply: () => ({
      steps: ['Reading his profile', 'Summing up how he learns and works'],
      tools: [{ name: 'read_file', argument: 'about-me.md', icon: 'file', ms: 800 }],
      text: 'He learns by solving real problems: for SATA he learned IoT and LoRaWAN from scratch, did market research and built a working demo. When something does not work, he stops and rests; with a clear head he finds the way out. Outside of code he lifts weights, goes running and volunteers at events and foundations for young people. He is looking for a team with more experience: he believes that in the age of AI, what sets a professional apart is how they work with others.',
    }),
  },
  {
    test: /(who is|who are you|about (him|sebastian)|tell me about (him|sebastian|yourself)|background|english|student|study|studies|motivat|\bsena\b|quien es|sobre el\b|estudia\b|ingles|personal|motiva)/,
    reply: () => ({
      steps: ['Reading his profile', 'Summing up education, motivation and English'],
      tools: [{ name: 'read_file', argument: 'about-me.md', icon: 'file', ms: 800 }],
      text: 'Sebastian studies Software Analysis and Development at SENA, in Cali, Colombia, and is finishing the classroom stage. What motivates him most is solving real problems: as a volunteer he proposed and built the platform and the agents that now do half of the research for a youth program. He has C1 English (EF SET) and wants to start his internship in January 2027.',
    }),
  },
  {
    test: /(project|portfolio|sata\b|juventud|youth|forja|botrytis|flower|crop|\bbuilt\b|proyecto|\bflor|produccion|portafolio)/,
    reply: () => ({
      steps: ['Looking for his main projects', 'Summing up the problem, solution and impact of each one'],
      tools: [{ name: 'search_projects', argument: 'featured = 3', icon: 'search', ms: 1100 }],
      text: 'His 3 main projects:\n' + projects.map((p) => `• ${p.title}: ${p.description}`).join('\n'),
    }),
  },
  {
    test: /(stack|techno|tecnolog|\btools?\b|skills?\b|herramient|react|typescript|javascript|node|cloud|azure|foundry|back-?end|front-?end|database)/,
    reply: () => ({
      steps: ['Reading his tech stack', 'Grouping it by frontend, agents and cloud'],
      tools: [{ name: 'read_file', argument: 'stack.json', icon: 'file', ms: 800 }],
      text: stack.map((g) => `• ${g.title}: ${g.tools.map((t) => t.label).join(', ')}`).join('\n'),
    }),
  },
  {
    test: /(agent|\bia\b|\bai\b|llm|whatsapp|telegram|\bmeta\b|instagram|\bbots?\b|chatbot)/,
    reply: () => ({
      steps: ['Checking his experience with AI agents', 'Checking omnichannel integrations'],
      tools: [
        { name: 'search_projects', argument: 'tag = agents', icon: 'search', ms: 900 },
        { name: 'read_file', argument: 'integrations.md', icon: 'file', ms: 700 },
      ],
      text: 'He builds AI agents that solve real problems: agents that analyze public data (DANE, ICETEX) every week for a youth program in Cali, a Gemini assistant for SATA, his crop alert app, and sales agents for WhatsApp, Instagram and Facebook built with Forja, the framework by the Horizontes IA community (forjabots.com).',
    }),
  },
  {
    test: /(credential|certific|course|degree|education|universit|credencial|estudi|formacion|universidad|curso)/,
    reply: () => ({
      steps: ['Looking up credentials', 'Sorting them by institution'],
      tools: [{ name: 'check_credentials', argument: `${credentials.length} records`, icon: 'search', ms: 1000 }],
      text: `Earned:\n${credentialList(false)}\nIn progress:\n${credentialList(true)}`,
    }),
  },
  {
    test: /(contact|e-?mail|\breach\b|interview|schedule|meeting|\bcall\b|correo|entrevista|agenda|reunion|llamada)/,
    reply: () => ({
      steps: ['Getting the contact details'],
      tools: [{ name: 'get_contact', argument: 'preferred channel', icon: 'terminal', ms: 600 }],
      text: `You can write to ${site.email} or use the “Schedule an interview” button at the bottom of the page.`,
    }),
  },
  {
    test: /(github|linkedin|\bcv\b|resume|hoja de vida|curriculum)/,
    reply: () => ({
      steps: ['Looking for public profiles'],
      tools: [{ name: 'get_links', argument: 'github, linkedin', icon: 'terminal', ms: 600 }],
      text: `GitHub: ${site.github}\nLinkedIn: ${site.linkedin}\nThe PDF résumé is in the top menu.`,
    }),
  },
  {
    test: /(\bhi\b|hello|\bhey\b|good (morning|afternoon|evening)|hola|buenas|saludos)/,
    reply: () => ({
      steps: ['Saying hello and offering topics'],
      tools: [],
      text: `Hi! I'm ${site.name}'s agent. I can tell you about his projects, stack, credentials or availability. What would you like to know?`,
    }),
  },
]

export function answer(question: string): AgentReply {
  const q = normalize(question)
  const hit = rules.find((r) => r.test.test(q))
  return (
    hit?.reply() ?? {
      steps: ['No exact topic found', 'Suggesting the available topics'],
      tools: [],
      text: `Good question. I can talk about his projects, tech stack, credentials or availability. For anything more specific, write to him at ${site.email}.`,
    }
  )
}

export const suggestions = ['Who is Sebastian?', 'What are his main projects?', "What's his tech stack?", 'How can I contact him?']
