import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";
import { useLanguage } from "../i18n/LanguageProvider";
import {
  askAssistant,
  ChatApiError,
  trimHistory,
  type ChatMessage,
} from "../lib/chat";
import {
  resolveProjectFilter,
  resolveTerminalCommand,
  type TerminalCommand,
} from "../lib/terminal";

const PROMPT = "rhyan@dev:~$";
const COMMAND_ORDER: TerminalCommand[] = [
  "help",
  "projects",
  "stack",
  "cv",
  "contact",
  "ai",
  "clear",
  "exit",
];
const SHORTCUT_ORDER: TerminalCommand[] = [
  "projects",
  "stack",
  "cv",
  "contact",
  "ai",
  "help",
  "clear",
  "exit",
];

interface TerminalLine {
  id: number;
  node: ReactNode;
}

export function Terminal({ onExit }: { onExit: () => void }) {
  const { lang, t } = useLanguage();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const aiHistory = useRef<ChatMessage[]>([]);
  const aiPending = useRef(false);
  const nextId = useRef(1);

  const cvUrl =
    lang === "en"
      ? "/img-home/curriculo/Rhyan-Lemos-Silveira-CV-EN.pdf"
      : "/img-home/curriculo/Rhyan-Lemos-Silveira-CV.pdf";
  const linkedinUrl =
    lang === "en"
      ? "https://www.linkedin.com/in/rhyan-lemos-silveira/?locale=en-US"
      : "https://www.linkedin.com/in/rhyan-lemos-silveira/";

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onExit]);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [lines]);

  // ponytail: existing lines keep the language they were printed in; rerun the command to get the new language.
  const renderOutput = (command: TerminalCommand | null, text: string): ReactNode => {
    switch (command) {
      case "help":
        return (
          <div className="space-y-2">
            <p className="text-fg">{t.terminal.output.helpTitle}</p>
            <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
              {COMMAND_ORDER.map((item) => (
                <div key={item} className="contents">
                  <dt className="text-mint">{t.terminal.shortcuts[item]}</dt>
                  <dd className="text-muted">{t.terminal.commands[item]}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      case "projects": {
        const filter = resolveProjectFilter(text);
        if (filter === null) {
          return <p className="text-amber">{t.terminal.output.unknownFilter}</p>;
        }
        const list =
          filter === "all"
            ? projects[lang]
            : projects[lang].filter((project) => project.category === filter);
        return (
          <div className="space-y-3">
            <p className="text-fg">
              {t.terminal.output.projectsTitle}
              {filter !== "all" && (
                <span className="text-muted"> {t.projects.filters[filter]}</span>
              )}
            </p>
            <ul className="space-y-3">
              {list.map((project) => (
                <li key={project.title}>
                  <p className="text-fg">
                    {project.title}{" "}
                    <span className="text-muted">
                      · {t.projects.filters[project.category]}
                    </span>
                  </p>
                  <p className="text-xs text-muted">{project.tech.join(" · ")}</p>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mint underline-offset-4 hover:underline"
                      >
                        {t.terminal.output.repo} ↗
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mint underline-offset-4 hover:underline"
                      >
                        {t.terminal.output.demo} ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      }
      case "stack":
        return (
          <div className="space-y-3">
            <p className="text-fg">{t.terminal.output.stackTitle}</p>
            {skillCategories[lang].map((category) => (
              <div key={category.title}>
                <p className="text-fg">{category.title}</p>
                <p className="text-muted">
                  {category.skills.map((skill) => skill.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        );
      case "cv":
        return (
          <p>
            <span className="text-muted">{t.terminal.output.cvHint} </span>
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="text-mint underline underline-offset-4 hover:text-mint-strong"
            >
              {t.terminal.output.cvLabel} ↗
            </a>
          </p>
        );
      case "ai":
        return <p className="text-muted">{t.terminal.output.aiHint}</p>;
      case "contact":
        return (
          <div className="space-y-2">
            <p className="text-fg">{t.terminal.output.contactTitle}</p>
            <ul className="space-y-1">
              <li>
                <span className="text-muted">{t.terminal.output.email}: </span>
                <a
                  href="mailto:rhyan05@outlook.com"
                  className="text-mint underline-offset-4 hover:underline"
                >
                  rhyan05@outlook.com
                </a>
              </li>
              <li>
                <span className="text-muted">{t.terminal.output.linkedin}: </span>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-mint underline-offset-4 hover:underline"
                >
                  in/rhyan-lemos-silveira ↗
                </a>
              </li>
              <li>
                <span className="text-muted">{t.terminal.output.github}: </span>
                <a
                  href="https://github.com/rhyan05"
                  target="_blank"
                  rel="noreferrer"
                  className="text-mint underline-offset-4 hover:underline"
                >
                  github.com/rhyan05 ↗
                </a>
              </li>
              <li>
                <span className="text-muted">{t.terminal.output.location}: </span>
                <span className="text-fg">{t.contact.location}</span>
              </li>
            </ul>
          </div>
        );
      default:
        return <p className="text-amber">{t.terminal.notFound(text)}</p>;
    }
  };

  const run = (raw: string) => {
    const text = raw.trim();
    if (!text) return;

    setInput("");
    setHistory((previous) => [...previous, text]);
    setHistoryIndex(-1);

    const command = resolveTerminalCommand(text);
    if (command === "clear") {
      setLines([]);
      aiHistory.current = [];
      return;
    }
    if (command === "exit") {
      onExit();
      return;
    }

    if (command === "ai") {
      const question = text.trim().split(/\s+/).slice(1).join(" ");
      const aiCommandId = nextId.current++;
      const aiOutputId = nextId.current++;
      setLines((previous) => [
        ...previous,
        {
          id: aiCommandId,
          node: (
            <p className="break-words">
              <span className="text-mint">{PROMPT}</span>{" "}
              <span className="text-fg">{text}</span>
            </p>
          ),
        },
        {
          id: aiOutputId,
          node: question ? (
            <p className="text-muted">{t.terminal.output.aiThinking}</p>
          ) : (
            <p className="text-muted">{t.terminal.output.aiHint}</p>
          ),
        },
      ]);
      if (!question || aiPending.current) return;

      aiPending.current = true;
      const history = [...aiHistory.current, { role: "user" as const, content: question }];
      askAssistant(history, lang)
        .then((reply) => {
          aiHistory.current = trimHistory([
            ...history,
            { role: "assistant", content: reply },
          ]);
          setLines((previous) =>
            previous.map((line) =>
              line.id === aiOutputId
                ? {
                    ...line,
                    node: <p className="whitespace-pre-wrap break-words text-fg">{reply}</p>,
                  }
                : line,
            ),
          );
        })
        .catch((error: unknown) => {
          setLines((previous) =>
            previous.map((line) =>
              line.id === aiOutputId
                ? {
                    ...line,
                    node: (
                      <p className="text-amber">
                        {error instanceof ChatApiError
                          ? error.message
                          : t.terminal.output.aiError}
                      </p>
                    ),
                  }
                : line,
            ),
          );
        })
        .finally(() => {
          aiPending.current = false;
        });
      return;
    }

    const commandId = nextId.current++;
    const outputId = nextId.current++;
    setLines((previous) => [
      ...previous,
      {
        id: commandId,
        node: (
          <p className="break-words">
            <span className="text-mint">{PROMPT}</span>{" "}
            <span className="text-fg">{text}</span>
          </p>
        ),
      },
      { id: outputId, node: renderOutput(command, text) },
    ]);
  };

  const runShortcut = (command: TerminalCommand) => {
    run(t.terminal.shortcuts[command]);
    if (command !== "exit") inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      if (!history.length) return;
      event.preventDefault();
      const index =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index] ?? "");
    } else if (event.key === "ArrowDown" && historyIndex !== -1) {
      event.preventDefault();
      const index = historyIndex + 1;
      if (index >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(index);
        setInput(history[index] ?? "");
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-label={t.terminal.aria}
      className="fixed inset-0 z-40 flex flex-col bg-ink/95 pt-16 backdrop-blur-xl md:pt-[76px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aurora opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-25" />

      <div className="relative mx-auto flex min-h-0 w-full max-w-[1100px] flex-1 flex-col px-4 pb-4 md:px-5 md:pb-5">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-night/90 shadow-[0_40px_100px_-50px_rgba(46,242,182,0.4)]">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-muted md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-magenta/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
              </span>
              <span className="truncate">rhyan@dev: ~/portfolio</span>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[0.72rem] font-semibold text-fg transition-colors hover:border-mint/40 hover:text-mint"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              {t.terminal.close}
            </button>
          </div>

          <div
            ref={outputRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 font-mono text-[0.84rem] leading-relaxed md:px-6 md:text-sm"
          >
            <div className="space-y-1 text-muted">
              <p className="text-fg">{t.terminal.intro}</p>
              <p>{t.terminal.hint}</p>
            </div>
            {lines.map((line) => (
              <div key={line.id}>{line.node}</div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3 md:px-6">
            <span className="mr-1 text-[0.68rem] uppercase tracking-[0.16em] text-muted">
              {t.terminal.shortcutsLabel}
            </span>
            {SHORTCUT_ORDER.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => runShortcut(command)}
                className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.74rem] text-muted transition-colors hover:border-mint/40 hover:text-mint"
              >
                {t.terminal.shortcuts[command]}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-ink/60 px-4 py-3 font-mono text-[0.84rem] md:px-6 md:text-sm"
          >
            <label htmlFor="terminal-input" className="sr-only">
              {t.terminal.inputLabel}
            </label>
            <span aria-hidden="true" className="shrink-0 text-mint">
              {PROMPT}
            </span>
            <input
              id="terminal-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={t.terminal.placeholder}
              className="min-w-0 flex-1 bg-transparent text-fg caret-mint outline-none placeholder:text-muted/40"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
