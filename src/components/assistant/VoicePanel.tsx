import { useCallback, useEffect, useRef, useState } from "react";
import { BUSINESS, SERVICES } from "../../lib/business";
import { answerFor, type KbTopic } from "../../lib/knowledge";
import { Icon } from "../Icon";
import { useAssistantPanel } from "./AssistantContext";

// ---- Minimal SpeechRecognition / SpeechSynthesis typings (not in lib.dom) ----
interface SpeechRecognitionAlternative {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternative;
}
interface SpeechRecognitionResultListLike {
  length: number;
  [index: number]: SpeechRecognitionResultLike;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((e: { resultIndex: number; results: SpeechRecognitionResultListLike }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
interface SpeechRecognitionCtor {
  new (): SpeechRecognitionLike;
}
declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

interface TranscriptEntry {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: { label: string; href: string }[];
}

let idCounter = 0;
const nextId = () => `v${Date.now()}-${idCounter++}`;

const speechSupported = (): boolean =>
  typeof window !== "undefined" &&
  Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

const synthesisSupported = (): boolean =>
  typeof window !== "undefined" && "speechSynthesis" in window;

const cancelSynthesis = () => {
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* synthesis unavailable or already cancelled */
  }
};

/**
 * Concise, conversational spoken versions of the knowledge-base answers.
 * The transcript still shows the full written answer; what gets spoken aloud
 * is trimmed so it sounds natural and doesn't loop over the same phrases.
 */
const conciseSpeech = (topic: KbTopic): string => {
  switch (topic.id) {
    case "welcome":
      return `Hi! I'm JR AI at ${BUSINESS.name} in Winter Garden. I can help with services, hours, directions, and getting in touch. What do you need?`;
    case "services":
      return `We do ${SERVICES.map((s) => s.title.toLowerCase()).join(", ")}. That's a general guide, not a price list — call us and we'll talk about your vehicle.`;
    case "hours":
      return `We're open every day, Monday through Sunday, from 8 AM to 5 PM. For an appointment, call ${BUSINESS.phoneDisplay} and we'll confirm a time.`;
    case "location":
      return `We're at ${BUSINESS.fullAddress}. There's a directions button that opens turn-by-turn navigation for you.`;
    case "contact":
      return `The best way to reach us is by phone at ${BUSINESS.phoneDisplay}. You can also send a service request from this page.`;
    case "price":
      return `We don't list prices online because every vehicle is different. Call ${BUSINESS.phoneDisplay} or send a service request and we'll give you an honest estimate before any work is done.`;
    case "appointment":
      return `Call ${BUSINESS.phoneDisplay} to book a time that works for you, or submit a service request on this page and we'll confirm the details.`;
    case "oil":
      return `Yes, oil changes are one of our regular services. Call us or request service and we'll confirm what your vehicle needs.`;
    case "brakes":
      return `Yes, we do brake work — pads, rotors, and full brake system checks. If yours are squeaking or grinding, call ${BUSINESS.phoneDisplay} and we'll take a look.`;
    case "diagnostics":
      return `Yes, we run diagnostics and check engine code scans, and we explain the codes in plain language before any work starts. Call ${BUSINESS.phoneDisplay} to set it up.`;
    case "cooling":
      return `Yes — we handle cooling system and radiator work, including overheating issues and coolant leaks. Call ${BUSINESS.phoneDisplay} and describe what's happening.`;
    case "suspension":
      return `Yes, we work on suspension and steering — shocks, struts, and the noises and vibrations they cause. Call ${BUSINESS.phoneDisplay} and we'll figure it out.`;
    case "battery":
      return `Yes — batteries, alternators, starters, and no-start conditions are all in our wheelhouse. Call ${BUSINESS.phoneDisplay} and describe the symptom.`;
    case "tires":
      return `Yes, we offer tire service and rotations. Call us or request service and we'll help with what you need.`;
    case "maintenance":
      return `Yes, preventive maintenance is one of our specialties — catching small problems before they get expensive. Call ${BUSINESS.phoneDisplay} and we'll recommend what makes sense for your vehicle.`;
    case "inspections":
      return `Yes, we do vehicle inspections and walk you through what we find, honestly. Call ${BUSINESS.phoneDisplay} to arrange one.`;
    case "reviews":
      return `We're rated ${BUSINESS.rating} out of 5 from ${BUSINESS.reviewCount} Google reviews. Stop by and judge for yourself.`;
    case "warranty":
      return `Warranty terms depend on the specific job and the parts involved, so I won't guess at them here. Ask when you call about your repair and we'll be straight with you.`;
    case "shop-details":
      return `Here's what to expect at the shop: a wheelchair accessible entrance and parking, onsite services, oil changes, a mechanic on site, and a restroom. We accept credit cards, debit cards, and NFC mobile payments.`;
    case "who":
      return `I'm JR AI, the website assistant for ${BUSINESS.name}. I answer common questions from a built-in knowledge base. For anything specific, call ${BUSINESS.phoneDisplay} and you'll get a real person.`;
    case "thanks":
      return `You're welcome! Anything else I can help with — or call ${BUSINESS.phoneDisplay} when you're ready to talk to the team.`;
    case "bye":
      return `Thanks for stopping by! Call ${BUSINESS.phoneDisplay} or send a service request when you're ready, and we'll take care of you.`;
    case "fallback":
      return `I'm not sure about that one yet — I know the basics about the shop but can't answer everything. Call ${BUSINESS.phoneDisplay} or send a service request and the team will get back to you.`;
    default:
      return topic.answer;
  }
};

/** Pick a natural-sounding English voice when one is available. */
const pickNaturalVoice = (synth: SpeechSynthesis): SpeechSynthesisVoice | undefined => {
  try {
    const voices = synth.getVoices();
    if (!voices.length) return undefined;
    const english = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
    if (!english.length) return undefined;
    const preferred = [
      "Google US English",
      "Samantha",
      "Aria",
      "Jenny",
      "Michelle",
      "Zira",
      "Daniel",
      "Alex",
      "Karen",
      "Moira",
      "Tessa",
      "Fiona",
    ];
    for (const name of preferred) {
      const hit = english.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
      if (hit) return hit;
    }
    return english.find((v) => v.localService) ?? english[0];
  } catch {
    return undefined;
  }
};

/** Split long text into sentence-sized chunks (Chrome stalls long utterances). */
const chunkForSpeech = (text: string): string[] => {
  const t = text.trim();
  if (!t) return [];
  if (t.length <= 220) return [t];
  const parts = t.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [t];
  const chunks: string[] = [];
  let current = "";
  for (const part of parts) {
    if (current && (current + part).length > 220) {
      chunks.push(current.trim());
      current = part;
    } else {
      current += part;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
};

export function VoicePanel() {
  const { setPanel } = useAssistantPanel();

  const [recognitionSupported] = useState(speechSupported);
  const [listening, setListening] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [interim, setInterim] = useState("");
  const [entries, setEntries] = useState<TranscriptEntry[]>([]);
  const [micError, setMicError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  // Monotonic session counter: every start/stop bumps it, so event handlers
  // captured by an old recognition instance can never affect the current one.
  const recognitionSessionRef = useRef(0);
  // Monotonic speech token: bumping it cancels any in-flight utterance chain.
  const speechTokenRef = useRef(0);
  const lastFinalIndexRef = useRef(0);
  const lastSpokenRef = useRef<string | null>(null);
  const mutedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  mutedRef.current = muted;

  // Scroll transcript to bottom when it grows.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [entries, interim, listening]);

  // Warm the speech-synthesis voice list so the first reply can use a
  // natural voice (voices arrive asynchronously on some platforms).
  useEffect(() => {
    if (!synthesisSupported()) return;
    const synth = window.speechSynthesis;
    try {
      synth.getVoices();
    } catch {
      /* ignore */
    }
    const onVoicesChanged = () => {
      try {
        synth.getVoices();
      } catch {
        /* ignore */
      }
    };
    synth.addEventListener("voiceschanged", onVoicesChanged);
    return () => synth.removeEventListener("voiceschanged", onVoicesChanged);
  }, []);

  // Unmount safety net: never leave the mic or speech running when the panel
  // is closed/switched away for any reason.
  useEffect(() => {
    return () => {
      const rec = recognitionRef.current;
      if (rec) {
        try {
          rec.abort();
        } catch {
          /* already stopped */
        }
      }
      recognitionRef.current = null;
      recognitionSessionRef.current++;
      speechTokenRef.current++;
      cancelSynthesis();
    };
  }, []);

  /**
   * Stop recognition immediately and invalidate every callback belonging to
   * the previous recognition session. `abort` kills the mic instantly (used
   * before speaking/closing/clearing); `stop` lets the engine finalize
   * gracefully (used when the user taps "Stop Listening").
   */
  const stopRecognition = useCallback((mode: "stop" | "abort" = "abort") => {
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    recognitionSessionRef.current++; // stale handlers can no longer mutate state
    if (rec) {
      try {
        rec[mode]();
      } catch {
        /* already stopped */
      }
    }
    setListening(false);
    setInterim("");
  }, []);

  /**
   * Speak a reply aloud. This is the ONLY place speechSynthesis is used, and
   * it NEVER starts recognition — instead it closes the mic first so spoken
   * audio can never feed back into the microphone.
   */
  const speak = useCallback(
    (text: string, force = false) => {
      if (!synthesisSupported()) return;
      if (mutedRef.current && !force) return;

      // Guard 1: reading a response aloud must never trigger the microphone.
      stopRecognition("abort");

      const synth = window.speechSynthesis;
      const token = ++speechTokenRef.current;
      // Guard 2: cancel any prior utterance before speaking.
      cancelSynthesis();

      const chunks = chunkForSpeech(text);
      if (chunks.length === 0) {
        setSpeaking(false);
        return;
      }

      const voice = pickNaturalVoice(synth);
      let index = 0;
      const speakNext = () => {
        if (token !== speechTokenRef.current) return; // cancelled/stale
        if (index >= chunks.length) {
          setSpeaking(false);
          return;
        }
        const utter = new SpeechSynthesisUtterance(chunks[index++]);
        utter.lang = "en-US";
        utter.rate = 1.12; // brisk but natural
        utter.pitch = 1;
        if (voice) utter.voice = voice;
        utter.onstart = () => {
          // These callbacks only reflect speech state — they never start the mic.
          if (token === speechTokenRef.current) setSpeaking(true);
        };
        utter.onend = () => speakNext();
        utter.onerror = () => {
          if (token === speechTokenRef.current) setSpeaking(false);
        };
        try {
          synth.speak(utter);
        } catch {
          if (token === speechTokenRef.current) setSpeaking(false);
        }
      };

      setSpeaking(true);
      // Chrome can drop an utterance queued immediately after cancel(); yield once.
      window.setTimeout(() => {
        if (token === speechTokenRef.current) speakNext();
      }, 0);
    },
    [stopRecognition],
  );

  const handleUtterance = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      // A response is starting: close the mic before anything is spoken aloud.
      stopRecognition("abort");
      setEntries((prev) => [...prev, { id: nextId(), role: "user", text }]);
      const topic = answerFor(text);
      setEntries((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          text: topic.answer,
          actions: topic.actions,
        },
      ]);
      const spoken = conciseSpeech(topic);
      lastSpokenRef.current = spoken;
      speak(spoken);
    },
    [speak, stopRecognition],
  );

  /**
   * Start listening. `recognition.start()` — the only call that can request
   * the microphone — lives exclusively here, invoked only by the explicit
   * "Start Speaking" button.
   */
  const startListening = useCallback(() => {
    if (!recognitionSupported) return;
    setMicError(null);
    // Kill any lingering recognition before opening a fresh session.
    const old = recognitionRef.current;
    if (old) {
      recognitionRef.current = null;
      try {
        old.abort();
      } catch {
        /* already stopped */
      }
    }
    const session = ++recognitionSessionRef.current;
    lastFinalIndexRef.current = 0;

    const Ctor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    // Handlers only act while this instance is still the active session —
    // a stale instance (aborted, replaced, or closed) can never change state.
    const isCurrent = () =>
      recognitionSessionRef.current === session && recognitionRef.current === rec;

    rec.onstart = () => {
      if (isCurrent()) setListening(true);
    };
    rec.onend = () => {
      // Deliberately NOT restarting recognition here. When the browser ends
      // recognition, listening stays off until the user taps Start Speaking.
      if (isCurrent()) setListening(false);
    };

    rec.onresult = (e) => {
      if (!isCurrent()) return;
      const results = e.results;
      let newFinal = "";
      let i = lastFinalIndexRef.current;
      for (; i < results.length; i++) {
        const r = results[i];
        if (r && r.isFinal) {
          newFinal += r[0].transcript + " ";
          lastFinalIndexRef.current = i + 1;
        }
      }
      if (newFinal.trim()) {
        handleUtterance(newFinal.trim());
        // handleUtterance closes the mic; ignore any further events.
        return;
      }
      // Interim text for live feedback.
      let interimText = "";
      for (let j = lastFinalIndexRef.current; j < results.length; j++) {
        const r = results[j];
        if (r && !r.isFinal) interimText += r[0].transcript;
      }
      setInterim(interimText);
    };

    rec.onerror = (e) => {
      if (!isCurrent()) return;
      setListening(false);
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setMicError(
          "Microphone access was blocked. Allow microphone permission in your browser, then tap Start Speaking again.",
        );
      } else if (e.error === "no-speech") {
        setMicError(null);
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            text: "I didn't catch that — tap Start Speaking and try again.",
          },
        ]);
      } else if (e.error !== "aborted") {
        setMicError(`Voice recognition error (${e.error}). Please try again.`);
      }
    };

    recognitionRef.current = rec;
    try {
      // `start()` triggers the browser's microphone permission prompt — this is
      // the deliberate user action required before any mic access.
      rec.start();
    } catch {
      // Already started or unavailable — reflect the real state.
      if (isCurrent()) setListening(true);
    }
  }, [recognitionSupported, handleUtterance]);

  const stopListening = useCallback(() => {
    stopRecognition("stop");
  }, [stopRecognition]);

  const replayLast = useCallback(() => {
    // Replay speaks only — it never starts recognition. `speak` also closes
    // the mic first, so replaying while listening safely stops the mic.
    const spoken = lastSpokenRef.current;
    if (spoken) speak(spoken, true);
  }, [speak]);

  const toggleMute = useCallback(() => {
    if (!muted) {
      // Muting interrupts any speech already playing.
      speechTokenRef.current++;
      setSpeaking(false);
      cancelSynthesis();
    }
    setMuted((m) => !m);
  }, [muted]);

  const clearTranscript = useCallback(() => {
    // Clearing stops both the mic and any speech.
    stopRecognition("abort");
    speechTokenRef.current++;
    cancelSynthesis();
    lastSpokenRef.current = null;
    setEntries([]);
    setInterim("");
    setSpeaking(false);
  }, [stopRecognition]);

  const closePanel = useCallback(() => {
    // Closing stops both the mic and any speech.
    stopRecognition("abort");
    speechTokenRef.current++;
    cancelSynthesis();
    setSpeaking(false);
    setPanel(null);
  }, [setPanel, stopRecognition]);

  return (
    <section
      aria-label="Voice Assistant"
      className="flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-navy-200 bg-white shadow-lift"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-3 border-b border-navy-100 bg-navy-950 px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-600">
            <Icon name="mic" size={18} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-tight">Voice Assistant</p>
            <p className="truncate text-[11px] text-navy-200/80">
              {listening ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Listening…
                </span>
              ) : speaking ? (
                "Speaking…"
              ) : (
                "Tap Start Speaking"
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={closePanel}
          aria-label="Close Voice Assistant"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-navy-100 transition hover:bg-white/10 hover:text-white"
        >
          <Icon name="x" size={18} />
        </button>
      </header>

      {/* Transcript */}
      <div
        ref={scrollRef}
        aria-live="polite"
        className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-navy-50/50 px-4 py-4"
      >
        {!recognitionSupported ? (
          <div className="animate-fade-in rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            <p className="font-display font-bold">Voice recognition isn&rsquo;t supported here.</p>
            <p className="mt-1">
              Your browser doesn&rsquo;t offer speech recognition. You can still use{" "}
              <button
                type="button"
                onClick={() => setPanel("chat")}
                className="font-bold underline underline-offset-2"
              >
                JR AI chat
              </button>{" "}
              or call us directly.
            </p>
          </div>
        ) : null}

        {micError ? (
          <div className="animate-fade-in rounded-xl border border-red-300 bg-red-50 p-4 text-sm leading-relaxed text-red-900">
            <p className="font-display font-bold">Microphone issue</p>
            <p className="mt-1">{micError}</p>
          </div>
        ) : null}

        {entries.length === 0 && recognitionSupported && !micError ? (
          <p className="rounded-xl border border-dashed border-navy-200 bg-white p-4 text-sm leading-relaxed text-navy-500">
            Tap <strong className="text-navy-800">Start Speaking</strong> and ask something
            like &ldquo;what are your hours?&rdquo; or &ldquo;how do I get directions?&rdquo;.
            Your browser will ask for microphone permission the first time you tap it.
          </p>
        ) : null}

        {entries.map((entry) => (
          <div key={entry.id} className={`flex ${entry.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] ${entry.role === "user" ? "" : "animate-fade-in"}`}>
              <div className={entry.role === "user" ? "bubble-user" : "bubble-assistant"}>
                <p className="whitespace-pre-line leading-relaxed">{entry.text}</p>
              </div>
              {entry.actions && entry.actions.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {entry.actions.map((a) => (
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

        {interim ? (
          <div className="flex justify-end">
            <p className="rounded-2xl rounded-br-md bg-navy-100 px-3.5 py-2.5 text-sm italic text-navy-600">
              {interim}
            </p>
          </div>
        ) : null}

        {listening ? (
          <div className="flex justify-start">
            <div className="bubble-assistant flex items-center gap-1.5 !shadow-none" aria-label="Listening">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 animate-blink rounded-full bg-accent-500"
                  style={{ animationDelay: `${i * 0.18}s` }}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-4 gap-2 border-t border-navy-100 bg-white px-3 py-3">
        {!listening ? (
          <button
            type="button"
            onClick={startListening}
            disabled={!recognitionSupported}
            className="col-span-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="mic" size={16} />
            Start Speaking
          </button>
        ) : (
          <button
            type="button"
            onClick={stopListening}
            className="col-span-2 inline-flex animate-pulse-ring items-center justify-center gap-2 rounded-lg bg-navy-900 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            <Icon name="square" size={14} />
            Stop Listening
          </button>
        )}

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? "Unmute voice responses" : "Mute voice responses"}
          title={muted ? "Unmute" : "Mute"}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-navy-200 px-2 py-2.5 text-xs font-bold text-navy-800 transition hover:border-navy-400"
        >
          <Icon name={muted ? "volume-x" : "volume"} size={16} />
          <span className="hidden sm:inline">{muted ? "Unmute" : "Mute"}</span>
        </button>

        <button
          type="button"
          onClick={replayLast}
          disabled={entries.length === 0}
          aria-label="Replay last response"
          title="Replay last response"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-navy-200 px-2 py-2.5 text-xs font-bold text-navy-800 transition hover:border-navy-400 disabled:opacity-40"
        >
          <Icon name="rotate-ccw" size={16} />
          <span className="hidden sm:inline">Replay</span>
        </button>

        <button
          type="button"
          onClick={clearTranscript}
          disabled={entries.length === 0}
          aria-label="Clear transcript"
          title="Clear transcript"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-navy-200 px-2 py-2.5 text-xs font-bold text-navy-800 transition hover:border-navy-400 disabled:opacity-40"
        >
          <Icon name="trash" size={16} />
          <span className="hidden sm:inline">Clear</span>
        </button>

        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="col-span-4 inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          <Icon name="phone" size={15} />
          Call {BUSINESS.phoneDisplay}
        </a>
      </div>

      <p className="border-t border-navy-100 bg-navy-50/70 px-4 py-2 text-[10px] leading-snug text-navy-500">
        Voice Assistant is separate from JR AI. Speech is processed in your browser and
        answers are spoken aloud. Call{" "}
        <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy-700 underline underline-offset-1">
          {BUSINESS.phoneDisplay}
        </a>{" "}
        for confirmed info.
      </p>
    </section>
  );
}
