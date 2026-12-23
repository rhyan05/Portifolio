export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export const MAX_HISTORY = 6;
export const MAX_CHARS = 500;

export class ChatApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export function trimHistory(messages: ChatMessage[]): ChatMessage[] {
  return messages
    .filter(
      (message) =>
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string" &&
        message.content.trim().length > 0,
    )
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_CHARS),
    }))
    .slice(-MAX_HISTORY);
}

export async function askAssistant(
  messages: ChatMessage[],
  lang: "pt" | "en",
): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: trimHistory(messages), lang }),
  });

  const data = (await response.json().catch(() => null)) as
    | { reply?: unknown; error?: unknown }
    | null;

  if (!response.ok) {
    throw new ChatApiError(
      typeof data?.error === "string" ? data.error : `HTTP ${response.status}`,
      response.status,
    );
  }
  if (typeof data?.reply !== "string" || !data.reply) {
    throw new ChatApiError("Invalid response", 502);
  }
  return data.reply;
}
