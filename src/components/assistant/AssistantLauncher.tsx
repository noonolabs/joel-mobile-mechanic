import { BUSINESS } from "../../lib/business";
import { Icon } from "../Icon";
import { useAssistantPanel } from "./AssistantContext";
import { JrAiPanel } from "./JrAiPanel";
import { VoicePanel } from "./VoicePanel";

/**
 * Floating assistant launcher: two distinct, persistent buttons — JR AI (chat)
 * and Voice Assistant. Panels mount only after the user opens them, so no
 * browser API is touched at load time.
 */
export function AssistantLauncher() {
  const { panel, setPanel } = useAssistantPanel();
  const open = panel !== null;

  return (
    <>
      {/* Panels — mount only when opened (client interaction) */}
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          className="fixed inset-x-3 bottom-3 z-50 h-[min(82dvh,660px)] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:h-[min(80dvh,640px)] lg:w-[400px]"
        >
          {panel === "chat" ? <JrAiPanel /> : null}
          {panel === "voice" ? <VoicePanel /> : null}
        </div>
      ) : null}

      {/* Floating launcher buttons — hidden while a panel is open */}
      <div
        className={`fixed right-3 z-40 flex flex-col items-end gap-2.5 transition-opacity duration-200 ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        } bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-6 lg:right-6`}
      >
        <button
          type="button"
          onClick={() => setPanel("chat")}
          aria-label="Open JR AI chat assistant"
          aria-haspopup="dialog"
          className="group flex items-center gap-2 rounded-full bg-navy-900 py-2.5 pr-4 pl-3 text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-navy-800"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-600 text-white">
            <Icon name="chat" size={18} />
          </span>
          <span className="font-display text-sm font-bold">JR AI</span>
        </button>

        <button
          type="button"
          onClick={() => setPanel("voice")}
          aria-label="Open Voice Assistant — uses your microphone only after you tap Start Speaking"
          aria-haspopup="dialog"
          className="flex h-13 w-13 animate-pulse-ring items-center justify-center rounded-full bg-accent-600 p-3.5 text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-accent-700"
        >
          <Icon name="mic" size={22} />
        </button>
      </div>

      {/* Accessibility: hidden label for screen readers */}
      <span className="sr-only">
        {BUSINESS.name} assistants: JR AI chat and Voice Assistant.
      </span>
    </>
  );
}
