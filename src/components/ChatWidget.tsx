import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import {
  askAssistant,
  ChatApiError,
  trimHistory,
  type ChatMessage,
} from "../lib/chat";

const MAX_QUESTION_CHARS = 400;

export function ChatWidget({ visible }: { visible: boolean }) {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const history = useRef<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, pending]);

  const send = (raw: string) => {
    const question = raw.trim().slice(0, MAX_QUESTION_CHARS);
    if (!question || pending) return;

    const nextHistory = [
      ...history.current,
      { role: "user" as const, content: question },
    ];
    setMessages((previous) => [...previous, { role: "user", content: question }]);
    setInput("");
    setError("");
    setPending(true);

    askAssistant(nextHistory, lang)
      .then((reply) => {
        history.current = trimHistory([
          ...nextHistory,
          { role: "assistant", content: reply },
        ]);
        setMessages((previous) => [...previous, { role: "assistant", content: reply }]);
      })
      .catch((err: unknown) => {
        setError(err instanceof ChatApiError ? err.message : t.chat.error);
      })
      .finally(() => setPending(false));
  };

  const clear = () => {
    history.current = [];
    setMessages([]);
    setError("");
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(input);
  };

  return (
    <>
      {visible && (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? t.chat.close : t.chat.open}
          aria-expanded={open}
          title={open ? t.chat.close : t.chat.open}
          className="fixed bottom-24 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-mint/40 bg-mint/15 text-mint shadow-[0_0_34px_-8px_rgba(46,242,182,0.8)] backdrop-blur-md transition-all duration-300 hover:bg-mint hover:text-ink"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      )}

      {visible && open && (
        <section
          role="dialog"
          aria-label={t.chat.assistant}
          className="fixed bottom-[9.5rem] right-6 z-50 flex max-h-[min(32rem,calc(100vh-12rem))] w-[min(22rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-night/95 shadow-[0_40px_100px_-50px_rgba(46,242,182,0.55)] backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-fg">{t.chat.title}</p>
              <p className="mt-0.5 text-xs text-muted">{t.chat.subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  aria-label={t.chat.clear}
                  title={t.chat.clear}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition-colors hover:border-mint/40 hover:text-mint"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div
            ref={listRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[0.82rem] leading-relaxed"
          >
            {messages.length === 0 ? (
              <div className="space-y-3">
                <p className="text-muted">{t.chat.welcome}</p>
                <div className="flex flex-wrap gap-2">
                  {t.chat.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => send(suggestion)}
                      className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-left text-[0.74rem] text-muted transition-colors hover:border-mint/40 hover:text-mint"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <p
                  key={index}
                  className={
                    message.role === "user"
                      ? "ml-6 rounded-2xl rounded-br-sm bg-mint/15 px-3 py-2 text-fg"
                      : "mr-2 whitespace-pre-wrap break-words rounded-2xl rounded-bl-sm bg-white/5 px-3 py-2 text-fg"
                  }
                >
                  {message.content}
                </p>
              ))
            )}
            {pending && <p className="text-muted">{t.chat.thinking}</p>}
            {error && <p className="text-amber">{error}</p>}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-ink/60 px-3 py-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              {t.chat.inputLabel}
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={MAX_QUESTION_CHARS}
              autoComplete="off"
              placeholder={t.chat.placeholder}
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[0.82rem] text-fg caret-mint outline-none placeholder:text-muted/50 focus:border-mint/40"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label={t.chat.send}
              title={t.chat.send}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-mint/40 bg-mint/15 text-mint transition-colors hover:bg-mint hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22l-4-9-9-4Z" />
              </svg>
            </button>
          </form>
        </section>
      )}
    </>
  );
}
