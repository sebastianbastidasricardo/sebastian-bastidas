import { BadgeCheck, CalendarClock, FolderGit2, Layers, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import CallChip from '@/components/reactbits/CallChip'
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
import { cn } from '@/lib/utils'

import { answer, suggestions, type AgentReply } from './agent-brain'

type Message =
  | { id: number; role: 'user'; text: string }
  | { id: number; role: 'agent'; text: string; trace?: AgentReply & { working: boolean } }

const greeting: Message = {
  id: 0,
  role: 'agent',
  text: `Hola, soy el agente IA de ${site.name}. Pregúntame por sus proyectos, stack técnico o disponibilidad para el Contrato de Aprendizaje SENA. Escribe @ para elegir un tema o / para un atajo.`,
}

const icon = (Icon: typeof Layers) => <Icon className="size-4" strokeWidth={1.75} />

const sources: PromptBarSource[] = [
  { key: 'proyectos', name: 'Proyectos', description: 'SATA, Agentes IA, Portal Juvenil', icon: icon(FolderGit2) },
  { key: 'stack', name: 'Stack', description: 'Frontend, agentes y cloud', icon: icon(Layers) },
  { key: 'credenciales', name: 'Credenciales', description: 'Microsoft, Javeriana, Helsinki…', icon: icon(BadgeCheck) },
  { key: 'disponibilidad', name: 'Disponibilidad', description: 'Contrato SENA · Ene 2027', icon: icon(CalendarClock) },
]

const commands: PromptBarCommand[] = [
  { key: 'proyectos', name: '/proyectos', description: 'Proyectos principales' },
  { key: 'stack', name: '/stack', description: 'Tecnologías que domina' },
  { key: 'disponibilidad', name: '/disponibilidad', description: 'Fecha de inicio y modalidad' },
  { key: 'contacto', name: '/contacto', description: 'Correo y entrevista' },
]

export function AgentChatSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = (text: string) => {
    const question = text.trim()
    if (!question || busy) return
    const reply = answer(question)
    const agentId = nextId.current + 1
    nextId.current += 2
    setMessages((m) => [
      ...m,
      { id: agentId - 1, role: 'user', text: question },
      { id: agentId, role: 'agent', text: '', trace: { ...reply, working: true } },
    ])
    setBusy(true)

    // Las herramientas corren en paralelo: el agente responde cuando termina la más lenta.
    const duration = Math.max(700, ...reply.tools.map((t) => t.ms)) + 350
    timer.current = window.setTimeout(() => {
      setMessages((m) =>
        m.map((msg) =>
          msg.id === agentId && msg.role === 'agent' && msg.trace
            ? { ...msg, text: reply.text, trace: { ...msg.trace, working: false } }
            : msg,
        ),
      )
      setBusy(false)
    }, duration)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full gap-0 border-l border-white/10 bg-[#070a0d]/95 p-0 text-white backdrop-blur-2xl sm:max-w-md"
      >
        <SheetHeader className="gap-1.5 px-6 pt-6 pb-5">
          <div className="flex items-center gap-2.5">
            <span className="glow-border relative grid size-9 place-items-center rounded-full bg-white/5">
              <Sparkles className="size-4 text-cyan-300" strokeWidth={1.75} />
            </span>
            <div>
              <SheetTitle className="text-[15px] font-medium text-white">Agente IA de Sebastián</SheetTitle>
              <SheetDescription className="flex items-center gap-1.5 text-[12px] text-white/50">
                <span className="size-1.5 rounded-full bg-cyan-400" /> En línea · usa herramientas en vivo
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
              <div key={m.id} className="flex flex-col items-start gap-2.5">
                {m.trace && (
                  <>
                    <ThoughtLine
                      working={m.trace.working}
                      steps={m.trace.steps}
                      label="Pensando…"
                      doneLabel="Pensó durante"
                      fontSize={13}
                      color="rgba(255,255,255,0.6)"
                      glyphColor="#22D3EE"
                    />
                    {m.trace.tools.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {m.trace.tools.map((t) => (
                          <CallChip
                            key={t.name + t.argument}
                            icon={t.icon}
                            name={t.name}
                            argument={t.argument}
                            status={m.trace?.working ? 'running' : 'done'}
                            expectedMs={t.ms}
                            size={30}
                            color="rgba(255,255,255,0.85)"
                            surfaceColor="#11161b"
                            progressColor="#22D3EE"
                            progressOpacity={0.16}
                            doneColor="#22D3EE"
                            className="text-[12px]"
                          />
                        ))}
                      </div>
                    )}
                  </>
                )}
                {m.text && (
                  <p
                    className={cn(
                      'max-w-[85%] whitespace-pre-line rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[14px] leading-relaxed text-white/85',
                      m.trace && 'animate-in fade-in slide-in-from-bottom-1 duration-300',
                    )}
                  >
                    {m.text}
                  </p>
                )}
              </div>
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
            placeholder="Pregúntale algo al agente…"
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
