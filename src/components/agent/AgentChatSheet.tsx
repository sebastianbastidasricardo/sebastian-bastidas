import { BadgeCheck, CalendarClock, FolderGit2, Layers, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import PromptBar, { type PromptBarCommand, type PromptBarSource } from '@/components/reactbits/PromptBar'
import ThoughtLine from '@/components/reactbits/ThoughtLine'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { site } from '@/data/site'
import { connectAgent, type ChatErrorCode } from '@/lib/forjaChat'
import { cn } from '@/lib/utils'

type Message =
  | { id: number; role: 'user'; text: string }
  /** `thought` existe en las respuestas a una pregunta: muestra "Thinking…" mientras llega. */
  | { id: number; role: 'agent'; text: string; thought?: { working: boolean } }

type Agent = ReturnType<typeof connectAgent>

const greeting: Message = {
  id: 0,
  role: 'agent',
  text: `Hi, I'm ${site.name}'s AI agent. Ask me about his projects, tech stack or availability for an internship. Type @ to pick a topic or / for a shortcut.`,
}

const suggestions = ['Who is Sebastian?', 'What are his main projects?', "What's his tech stack?", 'How can I contact him?']

const errorText: Record<ChatErrorCode, string> = {
  limit: `This chat has reached its message limit. You can write to Sebastian at ${site.email}.`,
  network: `I couldn't send your message. Please try again, or book an interview at https://cal.com/${site.calLink}`,
}

const icon = (Icon: typeof Layers) => <Icon className="size-4" strokeWidth={1.75} />

const sources: PromptBarSource[] = [
  { key: 'projects', name: 'Projects', description: 'SATA, Cali Youth Platform, Forja', icon: icon(FolderGit2) },
  { key: 'stack', name: 'Stack', description: 'Frontend, agents and cloud', icon: icon(Layers) },
  { key: 'credentials', name: 'Credentials', description: 'Microsoft, Javeriana, Helsinki…', icon: icon(BadgeCheck) },
  { key: 'availability', name: 'Availability', description: 'Internship · Jan 2027', icon: icon(CalendarClock) },
]

const commands: PromptBarCommand[] = [
  { key: 'projects', name: '/projects', description: 'Main projects' },
  { key: 'stack', name: '/stack', description: 'Technologies he works with' },
  { key: 'availability', name: '/availability', description: 'Start date and work mode' },
  { key: 'contact', name: '/contact', description: 'Email and interview' },
]

const URL_RE = /(https:\/\/[^\s<>"]+)/g

/** Convierte las direcciones https:// del texto en enlaces, sin insertar HTML. */
function withLinks(text: string): ReactNode[] {
  return text.split(URL_RE).map((part, i) => {
    if (i % 2 === 0) return part
    const url = part.replace(/[.,;:!?)\]]+$/, '')
    return [
      <a
        key={i}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all underline decoration-white/40 underline-offset-2 transition-colors hover:text-white hover:decoration-cyan-300"
      >
        {url}
      </a>,
      part.slice(url.length),
    ]
  })
}

/** Pone el texto en la respuesta que está esperando; si no hay ninguna (Sebastian escribe en vivo), agrega un mensaje. */
function deliver(messages: Message[], text: string, id: number): Message[] {
  const pending = messages.findLastIndex((m) => m.role === 'agent' && !!m.thought && !m.text)
  if (pending === -1) return [...messages, { id, role: 'agent', text }]
  return messages.map((m, i) => (i === pending && m.role === 'agent' ? { ...m, text, thought: { working: false } } : m))
}

export function AgentChatSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const agent = useRef<Agent | null>(null)

  // Conectado solo mientras el chat está abierto: así también llegan los mensajes que Sebastian escribe en vivo.
  useEffect(() => {
    if (!open) return
    const connection = connectAgent({
      onMessage: (text) => setMessages((m) => deliver(m, text, nextId.current++)),
      onTyping: (typing) => {
        setBusy(typing)
        if (!typing)
          setMessages((m) =>
            m.map((msg) => (msg.role === 'agent' && msg.thought?.working ? { ...msg, thought: { working: false } } : msg)),
          )
      },
      onError: (code) => setMessages((m) => deliver(m, errorText[code], nextId.current++)),
    })
    agent.current = connection
    return () => {
      connection.close()
      agent.current = null
      setBusy(false)
    }
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = (text: string) => {
    const question = text.trim()
    if (!question || busy || !agent.current) return
    const userId = nextId.current
    nextId.current += 2
    setMessages((m) => [
      ...m,
      { id: userId, role: 'user', text: question },
      { id: userId + 1, role: 'agent', text: '', thought: { working: true } },
    ])
    void agent.current.send(question)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="gap-0 border-l border-white/10 bg-[#070a0d] p-0 text-white data-[side=right]:w-full data-[side=right]:sm:max-w-md fine:bg-[#070a0d]/95 fine:backdrop-blur-2xl"
      >
        <SheetHeader className="gap-1.5 px-6 pt-6 pb-5">
          <div className="flex items-center gap-2.5">
            <span className="glow-border relative grid size-9 shrink-0 place-items-center rounded-full bg-white/5">
              <Sparkles className="size-4 text-cyan-300" strokeWidth={1.75} />
            </span>
            <div>
              <SheetTitle className="text-[15px] font-medium text-white">Sebastian's AI agent</SheetTitle>
              <SheetDescription className="flex items-center gap-1.5 text-[12px] text-white/50">
                <span className="size-1.5 rounded-full bg-cyan-400" /> Online · answers about my profile
              </SheetDescription>
            </div>
            <Badge className="mr-8 ml-auto rounded-full bg-cyan-glow/90 px-2 text-[10px] font-semibold text-white">
              AI
            </Badge>
          </div>
        </SheetHeader>
        <Separator className="bg-white/10" />

        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-6 py-6" aria-live="polite">
          {messages.map((m) =>
            m.role === 'user' ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-alabaster px-4 py-2.5 text-[14px] leading-relaxed text-carbon">
                  {m.text}
                </p>
              </div>
            ) : (
              // Una espera que terminó sin respuesta no deja una línea vacía.
              (m.text || m.thought?.working) && (
                <div key={m.id} className="flex flex-col items-start gap-2.5">
                  {m.thought && (
                    <ThoughtLine
                      working={m.thought.working}
                      label="Thinking…"
                      doneLabel="Thought for"
                      fontSize={13}
                      color="rgba(255,255,255,0.6)"
                      glyphColor="#22D3EE"
                    />
                  )}
                  {m.text && (
                    <p
                      className={cn(
                        'max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[14px] leading-relaxed text-white/85',
                        m.id !== greeting.id && 'animate-in fade-in slide-in-from-bottom-1 duration-300',
                      )}
                    >
                      {withLinks(m.text)}
                    </p>
                  )}
                </div>
              )
            ),
          )}
        </div>

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 px-6 pb-4">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] text-white/70 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="border-t border-white/10 p-4">
          <PromptBar
            placeholder="Ask the agent something…"
            sources={sources}
            commands={commands}
            models={[]}
            efforts={[]}
            busy={busy}
            onSend={(text) => send(text)}
            background="#11161b"
            menuBackground="#161c22"
            sparkColor="#22D3EE"
            width={448}
            radius={18}
            className="mx-auto"
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
