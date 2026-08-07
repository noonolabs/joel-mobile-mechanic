import { BUSINESS } from "../lib/business";
import { useAssistantPanel } from "./assistant/AssistantContext";
import { Icon } from "./Icon";

/**
 * Mobile-only sticky action bar (Call / Directions / Request Service).
 * It hides whenever an assistant panel is open so the two never overlap
 * on small screens.
 */
export function BottomBar() {
  const { panel } = useAssistantPanel();
  const hidden = panel !== null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-navy-200 bg-white/95 shadow-[0_-4px_20px_rgb(10_17_36/0.12)] backdrop-blur transition-transform duration-200 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label="Quick actions"
    >
      <div className="grid grid-cols-3 gap-1 px-2 py-2">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-accent-700 transition active:bg-accent-50"
        >
          <Icon name="phone" size={20} />
          <span className="text-[11px] font-bold">Call</span>
        </a>
        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-navy-800 transition active:bg-navy-50"
        >
          <Icon name="map-pin" size={20} />
          <span className="text-[11px] font-bold">Directions</span>
        </a>
        <a
          href="#contact"
          className="flex flex-col items-center gap-1 rounded-lg bg-accent-600 px-2 py-2 text-white shadow-lift transition active:bg-accent-700"
        >
          <Icon name="wrench" size={20} />
          <span className="text-[11px] font-bold">Request Service</span>
        </a>
      </div>
    </div>
  );
}
