// Conecta el chat del portafolio con el agente de IA (Forja).
// No contiene claves: el agente solo responde a sebastianbastidas.pages.dev.
// Recibe tanto las respuestas del agente como los mensajes que Sebastian
// escribe en vivo desde su panel.

const BOT_URL = import.meta.env?.DEV
  ? "/forja" // proxy de Vite, solo en desarrollo
  : "https://forja-starter-e77e12.sebastianbastidasricardo.workers.dev";

const STORAGE_KEY = "sebastian-agent-chat";
const FAST_POLL_MS = 600; // esperando una respuesta
const IDLE_POLL_MS = 3000; // chat abierto, por si Sebastian escribe
const TYPING_TIMEOUT_MS = 45_000;

export type ChatErrorCode = "limit" | "network";

export interface AgentChatHandlers {
  /** Llega un mensaje del agente o de Sebastian. */
  onMessage: (text: string) => void;
  /** Mostrar u ocultar el indicador de "escribiendo". */
  onTyping: (typing: boolean) => void;
  /** No se pudo enviar el mensaje. */
  onError: (code: ChatErrorCode) => void;
}

interface Session {
  id: string;
  after: number;
}

function loadSession(): Session {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "") as Session;
    if (typeof saved.id === "string" && typeof saved.after === "number") return saved;
  } catch {
    // Primera visita, o el navegador bloquea el almacenamiento.
  }
  return { id: "", after: 0 };
}

/** Abre la conexión con el agente. Llama a close() al cerrar el chat. */
export function connectAgent(handlers: AgentChatHandlers) {
  let session = loadSession();
  let waitingSince = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let closed = false;

  const save = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Sin almacenamiento, la conversación dura hasta recargar la página.
    }
  };

  const setWaiting = (waiting: boolean) => {
    waitingSince = waiting ? Date.now() : 0;
    handlers.onTyping(waiting);
  };

  const schedule = () => {
    clearTimeout(timer);
    if (!closed) timer = setTimeout(poll, waitingSince ? FAST_POLL_MS : IDLE_POLL_MS);
  };

  async function poll() {
    if (session.id && document.visibilityState !== "hidden") {
      const query = new URLSearchParams({ session: session.id, after: String(session.after) });
      const data = (await fetch(`${BOT_URL}/web/poll?${query}`)
        .then((r) => r.json())
        .catch(() => null)) as { messages?: { content: string; created_at: number }[] } | null;

      if (!closed && data?.messages?.length) {
        session.after = Math.max(...data.messages.map((m) => m.created_at));
        save();
        if (waitingSince) setWaiting(false);
        data.messages.forEach((m) => handlers.onMessage(m.content));
      }
    }
    // Si Sebastian pausó al agente, puede no llegar respuesta: se deja de esperar.
    if (waitingSince && Date.now() - waitingSince > TYPING_TIMEOUT_MS) setWaiting(false);
    schedule();
  }

  async function send(text: string): Promise<boolean> {
    const message = text.trim();
    if (!message || closed) return false;
    setWaiting(true);
    try {
      const response = await fetch(`${BOT_URL}/web/send`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sessionId: session.id, text: message }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; sessionId?: string };
      if (data.sessionId && data.sessionId !== session.id) session = { id: data.sessionId, after: 0 };
      save();
      if (!response.ok || !data.ok) {
        setWaiting(false);
        handlers.onError(response.status === 429 ? "limit" : "network");
        return false;
      }
      schedule();
      return true;
    } catch {
      setWaiting(false);
      handlers.onError("network");
      return false;
    }
  }

  schedule();
  return {
    send,
    close() {
      closed = true;
      clearTimeout(timer);
    },
  };
}
