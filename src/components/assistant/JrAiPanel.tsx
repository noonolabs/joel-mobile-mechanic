import { useEffect, useRef, useState } from "react";
import { BUSINESS } from "../../lib/business";
import { answerFor, SUGGESTED_PROMPTS } from "../../lib/knowledge";
import {
  chatWithAssistant,
  getAssistantMode,
} from "../../lib/server-actions";
import type { ChatMessage } from "../../lib/server-actions";
import { Icon } from "../Icon";
import { useAssistantPanel } from "./AssistantContext";

export interface UiMessage extends ChatMessage {
  id: string;
  /** Set when the reply came from a fallback after an AI error. */
  note?: string;
  actions?: { label: string; href: string }[];
}

type Status = "idle" | "thinking" | "error";

let idCounter = 0;
const nextId = () => `m${Date.now()}-${idCounter++}`;

const LOCAL_STORAGE_KEY = "jr-ai-history-v1";

function localAnswer(text: string): UiMessage {
  const topic = answerFor(text);
  return {
    id: nextId(),
    role: "assistant",
    content: topic.answer,
    actions: topic.actions,
  };
}

export function JrAiPanel() {
  const { setPanel } = useAssistantPanel();
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [mode, setMode] = useState<"ai" | "local" | "loading">("loading");
  const [welcomeShown, setWelcomeShown] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load persisted conversation + assistant mode after mount (client only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UiMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setWelcomeShown(true);
        }
      }
    } catch {
      /* ignore corrupted storage */
    }
    getAssistantMode()
      .then((m) => setMode(m.mode))
      .catch(() => setMode("local"));
  }, []);

  // Persist conversation so it survives refreshes.
  useEffect(() => {
    try {
      if (messages.length > 0) localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* storage unavailable */
    }
  }, [messages]);

  // Show the welcome message once, when the conversation is fresh.
  useEffect(() => {
    if (!welcomeShown && messages.length === 0 && status === "idle") {
      setMessages([
        {
          id: nextId(),
          role: "assistant",
          content: `Hi, I'm JR AI — the assistant for ${BUSINESS.name} in Winter Garden, FL. Ask me about services, hours, directions, or how to get in touch.`,
          actions: [
            { label: "Call us", href: `tel:${BUSINESS.phoneTel}` },
            { label: "Request service", href: "#contact" },
          ],
        },
      ]);
      setWelcomeShown(true);
    }
  }, [welcomeShown, messages.length, status]);

  // Keep the transcript scrolled to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  function pushAssistant(msg: UiMessage) {
    setMessages((m) => [...m, msg]);
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || status === "thinking") return;
    setInput("");
    setStatus("thinking");
    setMessages((m) => [...m, { id: nextId(), role: "user", content: trimmed }]);

    const history: ChatMessage[] = messages
      .filter((m) => m.role !== "error")
      .slice(-8)
      .map(({ role, content }) => ({ role, content }));

    if (mode === "ai") {
      try {
        const result = await chatWithAssistant({ message: trimmed, history });
        if (result.mode === "ai" && result.text) {
          pushAssistant({ id: nextId(), role: "assistant", content: result.text });
          setStatus("idle");
          return;
        }
        // Provider returned nothing usable → local fallback, clearly noted.
        const fallback = localAnswer(trimmed);
        pushAssistant({
          ...fallback,
          note: "The online AI service wasn't available, so I answered from my local knowledge base.",
        });
        setStatus("idle");
        return;
      } catch {
        const fallback = localAnswer(trimmed);
        pushAssistant({
          ...fallback,
          note: "The online AI service hit an error, so I answered from my local knowledge base.",
        });
        setStatus("error");
        return;
      }
    }

    // Local mode: brief thinking pause for a natural feel.
    await new Promise((r) => setTimeout(r, 450));
    pushAssistant(localAnswer(trimmed));
    setStatus("idle");
  }

  return (
    <section
      aria-label="JR AI chat assistant"
      className="flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-navy-200 bg-white shadow-lift"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-3 border-b border-navy-100 bg-navy-950 px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-600">
            <Icon name="chat" size={18} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-tight">JR AI</p>
            <p className="truncate text-[11px] text-navy-200/80">
              {mode === "ai"
                ? "Connected to online AI"
                : mode === "loading"
                  ? "Starting up…"
                  : "Local assistant mode"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPanel(null)}
          aria-label="Close JR AI chat"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-navy-100 transition hover:bg-white/10 hover:text-white"
        >
          <Icon name="x" size={18} />
        </button>
      </header>

      {/* Transcript */}
      <div ref={scrollRef} className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-navy-50/50 px-4 py-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] ${m.role === "user" ? "" : "animate-fade-in"}`}>
              <div className={m.role === "user" ? "bubble-user" : "bubble-assistant"}>
                <p className="whitespace-pre-line leading-relaxed">{m.content}</p>
              </div>
              {m.note ? (
                <p className="mt-1.5 text-[11px] leading-snug text-amber-700">
                  {m.note}
                </p>
              ) : null}
              {m.actions && m.actions.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {m.actions.map((a) => (
                    <a
                      key={a.label}
                      href={a.href}
                      {...(a.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex items-center gap-1.5 rounded-full border border-accent-200 bg-accent-50 px-3 py-1.5 text-xs font-bold text-accent-700 transition hover:bg-accent-100"
                    >
                      {a.label}
                      {a.href.startsWith("http") ? <Icon name="external-link" size={12} /> : null}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ))}

        {status === "thinking" ? (
          <div className="flex justify-start">
            <div className="bubble-assistant flex items-center gap-1.5 !shadow-none" aria-label="JR AI is typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 animate-blink rounded-full bg-navy-400"
                  style={{ animationDelay: `${i * 0.18}s` }}
                />
              ))}
            </div>
          </div>
        ) : null}

        {status === "error" ? (
          <p className="text-center text-[11px] text-red-700">
            The online AI service had a problem — I switched to local answers for now.
          </p>
        ) : null}

        {/* Suggested prompts */}
        {messages.length <= 1 ? (
          <div className="pt-1">
            <p className="mb-2 text-[11px] font-bold tracking-wide text-navy-500 uppercase">
              Try asking
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  disabled={status === "thinking"}
                  className="rounded-full border border-navy-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-800 transition hover:border-accent-400 hover:text-accent-700 disabled:opacity-50"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Quick actions */}
      <div className="flex gap-2 border-t border-navy-100 bg-white px-3 pt-2.5">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-2 py-2 text-xs font-bold text-white transition hover:bg-navy-800"
        >
          <Icon name="phone" size={14} />
          Call
        </a>
        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-navy-200 px-2 py-2 text-xs font-bold text-navy-800 transition hover:border-navy-400"
        >
          <Icon name="map-pin" size={14} />
          Directions
        </a>
        <a
          href="#services"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-navy-200 px-2 py-2 text-xs font-bold text-navy-800 transition hover:border-navy-400"
        >
          <Icon name="wrench" size={14} />
          Services
        </a>
        <a
          href="#contact"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent-600 px-2 py-2 text-xs font-bold text-white transition hover:bg-accent-700"
        >
          <Icon name="send" size={14} />
          Service
        </a>
      </div>

      {/* Composer */}
      <form
        className="flex items-center gap-2 bg-white px-3 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <label htmlFor="jr-ai-input" className="sr-only">
          Message JR AI
        </label>
        <input
          ref={inputRef}
          id="jr-ai-input"
          type="text"
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about services, hours, directions…"
          className="input-field flex-1 !py-2.5"
          disabled={status === "thinking"}
        />
        <button
          type="submit"
          disabled={!input.trim() || status === "thinking"}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-600 text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="send" size={17} />
        </button>
      </form>

      {/* Honest notice */}
      <p className="border-t border-navy-100 bg-navy-50/70 px-4 py-2 text-[10px] leading-snug text-navy-500">
        JR AI is an automated assistant with a limited knowledge base — answers are
        informational and may be wrong. Call{" "}
        <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy-700 underline underline-offset-1">
          {BUSINESS.phoneDisplay}
        </a>{" "}
        for confirmed info.
      </p>
    </section>
  );
}
