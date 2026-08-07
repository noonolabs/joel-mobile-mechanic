import { createServerFn } from "@tanstack/react-start";

// Server-side integration points for JR AI and the service request form.
//
// Everything here is intentionally configurable via environment variables and
// never exposes secrets to the browser:
//   JR_AI_API_URL  — OpenAI-compatible chat completions endpoint (optional)
//   JR_AI_API_KEY  — bearer token for that endpoint (optional, server-only)
//   FORM_WEBHOOK_URL — URL to POST service requests to (optional)
//
// Until those are configured, the site runs in a fully honest local mode:
// JR AI answers from its local knowledge base, and the form shows a message
// asking visitors to call instead of pretending the request was delivered.

export type ChatMessage = { role: "user" | "assistant"; content: string };

export interface AssistantMode {
  mode: "ai" | "local";
}

const aiConfigured = () =>
  Boolean(process.env.JR_AI_API_URL && process.env.JR_AI_API_KEY);

export const getAssistantMode = createServerFn({ method: "GET" }).handler(
  async (): Promise<AssistantMode> => {
    return { mode: aiConfigured() ? "ai" : "local" };
  },
);

export interface ChatRequest {
  message: string;
  history: ChatMessage[];
}

export interface ChatResponse {
  mode: "ai" | "local";
  text: string | null;
}

export const chatWithAssistant = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as ChatRequest)
  .handler(async ({ data }): Promise<ChatResponse> => {
    const url = process.env.JR_AI_API_URL;
    const key = process.env.JR_AI_API_KEY;
    if (!url || !key) {
      return { mode: "local", text: null };
    }
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: process.env.JR_AI_MODEL ?? "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are JR AI, the friendly website assistant for JR's Auto Repair, " +
                "an auto repair shop at 704 S Dillard St, Winter Garden, FL 34787. " +
                "Phone (407) 347-8844. Open every day, Monday through Sunday, 8:00 AM to 5:00 PM. " +
                "You help visitors with services, hours, directions, and contacting the shop. Be concise, " +
                "helpful, and honest: never invent prices, warranties, availability, or appointments — " +
                "appointment times are only confirmed by the shop. If you don't " +
                "know, suggest calling (407) 347-8844 or using the service request form.",
            },
            ...data.history.slice(-8),
            { role: "user", content: data.message },
          ],
          max_tokens: 300,
        }),
      });
      if (!res.ok) {
        return { mode: "local", text: null };
      }
      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = json.choices?.[0]?.message?.content?.trim();
      return { mode: "ai", text: text && text.length > 0 ? text : null };
    } catch {
      // Provider unreachable — client will fall back to local answers.
      return { mode: "local", text: null };
    }
  });

export interface ServiceRequestPayload {
  name: string;
  phone: string;
  email?: string;
  service: string;
  message?: string;
}

export interface ServiceRequestResult {
  delivered: boolean;
}

export const submitServiceRequest = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as ServiceRequestPayload)
  .handler(async ({ data }): Promise<ServiceRequestResult> => {
    const webhook = process.env.FORM_WEBHOOK_URL;
    if (!webhook) return { delivered: false };
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          source: "jr-auto-repair-website",
        }),
      });
      return { delivered: res.ok };
    } catch {
      return { delivered: false };
    }
  });
