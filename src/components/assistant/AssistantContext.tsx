import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type AssistantPanel = "chat" | "voice" | null;

interface AssistantContextValue {
  panel: AssistantPanel;
  setPanel: (p: AssistantPanel) => void;
}

const AssistantContext = createContext<AssistantContextValue | null>(null);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<AssistantPanel>(null);

  const value = useMemo(() => ({ panel, setPanel }), [panel]);

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function useAssistantPanel() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error("useAssistantPanel must be used within AssistantProvider");
  return ctx;
}
