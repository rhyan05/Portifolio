import { KNOWLEDGE } from "./knowledge.js";

type Role = "user" | "assistant";

interface ChatMessage {
  role: Role;
  content: string;
}

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
}

const MAX_INPUT_MESSAGES = 12;
const MAX_HISTORY = 6;
const MAX_CHARS = 500;
const MAX_QUESTION_CHARS = 400;
const MAX_OUTPUT_TOKENS = 300;
const RATE_LIMIT_PER_MINUTE = 10;
const RATE_LIMIT_PER_DAY = 100;
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 50;

const SYSTEM_PROMPT = `Você é o assistente do portfólio de Rhyan Lemos. Responda SOMENTE sobre Rhyan (carreira, experiência, formação, stack, projetos, certificações, palestras, contato) com base nos FATOS abaixo. Se a pergunta fugir do tema ou os fatos não bastarem, diga que não tem essa informação e indique o contato (rhyan05@outlook.com). Responda no idioma da pergunta, em 2 a 4 frases objetivas, sem inventar, sem markdown pesado. Trate Rhyan em terceira pessoa.
FATOS:
${KNOWLEDGE}`;

// ponytail: cache e rate limit em memória somem a cada instância serverless; trocar por Upstash/Redis se o abuso ou o custo justificarem.
const cache = new Map<string, { reply: string; at: number }>();
const rateBuckets = new Map<string, number[]>();

function textErrors(lang: string) {
  const en = lang === "en";
  return {
    method: en ? "Method not allowed." : "Método não permitido.",
    invalid: en
      ? "Send a question as text."
      : "Envie uma pergunta em texto.",
    tooLong: en
      ? "Question too long. Keep it under 400 characters."
      : "Pergunta muito longa. Use até 400 caracteres.",
    rate: en
      ? "Too many messages. Wait a minute and try again."
      : "Muitas mensagens. Aguarde um minuto e tente novamente.",
    unavailable: en
      ? "AI assistant is unavailable right now."
      : "Assistente de IA indisponível no momento.",
    upstream: en
      ? "Could not get an answer right now. Try again shortly."
      : "Não consegui obter a resposta agora. Tente novamente em instantes.",
  };
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers?.["x-forwarded-for"];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return (value?.split(",")[0] ?? req.headers?.["x-real-ip"] ?? "unknown").toString().trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const dayAgo = now - 24 * 60 * 60 * 1000;
  const minuteAgo = now - 60 * 1000;
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => ts > dayAgo);
  if (recent.filter((ts) => ts > minuteAgo).length >= RATE_LIMIT_PER_MINUTE) return true;
  if (recent.length >= RATE_LIMIT_PER_DAY) return true;
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const valid: ChatMessage[] = [];
  for (const item of raw.slice(-MAX_INPUT_MESSAGES)) {
    if (!item || typeof item !== "object") continue;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string") continue;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    valid.push({ role, content: text });
  }

  if (!valid.length || valid[valid.length - 1]?.role !== "user") return null;
  return valid.slice(-MAX_HISTORY);
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readCached(key: string, now: number): string | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (now - entry.at > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.reply;
}

function writeCache(key: string, reply: string, now: number) {
  if (cache.size >= CACHE_MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, { reply, at: now });
}

async function askGemini(messages: ChatMessage[], apiKey: string): Promise<string> {
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: messages.map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }],
        })),
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
        },
      }),
      signal: AbortSignal.timeout(15000),
    },
  );

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("Gemini error", response.status, detail.slice(0, 300));
    throw new Error(`Gemini ${response.status}`);
  }

  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    usageMetadata?: unknown;
    promptFeedback?: { blockReason?: string };
  };
  console.info("Gemini usage", model, JSON.stringify(data.usageMetadata ?? {}));

  if (data.promptFeedback?.blockReason) throw new Error("blocked");
  const reply = (data.candidates?.[0]?.content?.parts ?? [])
    .map((part) => part.text ?? "")
    .join("")
    .trim();
  if (!reply) throw new Error("empty reply");
  return reply.slice(0, 1200);
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const body = req.body && typeof req.body === "object" ? (req.body as { lang?: unknown }) : {};
  const lang = body.lang === "en" ? "en" : "pt";
  const messagesText = textErrors(lang);

  if (req.method !== "POST") {
    res.status(405).json({ error: messagesText.method });
    return;
  }

  const messages = parseMessages(req.body);
  if (!messages) {
    res.status(400).json({ error: messagesText.invalid });
    return;
  }
  if (messages[messages.length - 1].content.length > MAX_QUESTION_CHARS) {
    res.status(400).json({ error: messagesText.tooLong });
    return;
  }

  const now = Date.now();
  if (isRateLimited(getClientIp(req), now)) {
    res.status(429).json({ error: messagesText.rate });
    return;
  }

  const lastQuestion = messages[messages.length - 1].content;
  const cacheKey = messages.length === 1 ? `${lang}|${normalize(lastQuestion)}` : "";
  if (cacheKey) {
    const cached = readCached(cacheKey, now);
    if (cached) {
      res.status(200).json({ reply: cached });
      return;
    }
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({ error: messagesText.unavailable });
    return;
  }

  try {
    const reply = await askGemini(messages, apiKey);
    if (cacheKey) writeCache(cacheKey, reply, now);
    res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat error", error instanceof Error ? error.message : error);
    res.status(502).json({ error: messagesText.upstream });
  }
}
