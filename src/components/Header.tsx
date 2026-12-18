import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { useMotion } from "../hooks/useMotion";
import type { Lang } from "../i18n/types";

interface HeaderProps {
  hidden: boolean;
  terminalOpen: boolean;
  onToggleTerminal: () => void;
}

export function Header({ hidden, terminalOpen, onToggleTerminal }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const { enabled: motionEnabled, toggle: toggleMotion } = useMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#about-me", label: t.nav.about },
    { href: "#trajetoria", label: t.nav.trajectory },
    { href: "#skills", label: t.nav.skills },
    { href: "#certifications", label: t.nav.certifications },
    { href: "#projects", label: t.nav.projects },
    { href: "#talks", label: t.nav.talks },
    { href: "#apresentacao", label: t.nav.presentation },
    { href: "#contact", label: t.nav.contact },
  ];

  const languages: Lang[] = ["pt", "en"];

  useEffect(() => {
    if (hidden) setMenuOpen(false);
  }, [hidden]);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b border-white/5 bg-night/80 backdrop-blur-xl transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-mint/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-mint via-violet to-magenta"
      />

      <div className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-3 py-3.5 sm:gap-4 sm:px-5 max-lg:py-3">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-1.5 text-[1.25rem] font-bold tracking-tight text-fg sm:gap-2 sm:text-[1.45rem]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-mint via-violet to-magenta text-[0.85rem] font-black text-ink shadow-[0_0_24px_-4px_rgba(46,242,182,0.7)] transition-transform duration-300 group-hover:rotate-6 sm:h-8 sm:w-8 sm:text-[0.95rem]">
            R
          </span>
          <span>
            Rhyan<span className="text-mint">.dev</span>
          </span>
        </a>

        <nav
          aria-label={t.nav.mainAria}
          className={`flex items-center max-lg:absolute max-lg:left-0 max-lg:top-full max-lg:w-full max-lg:overflow-hidden max-lg:border-b max-lg:border-white/10 max-lg:bg-night/95 max-lg:backdrop-blur-xl max-lg:transition-all max-lg:duration-500 ${
            menuOpen ? "max-lg:max-h-[500px] max-lg:opacity-100" : "max-lg:max-h-0 max-lg:opacity-0"
          }`}
        >
          <ul className="flex items-center gap-6 max-lg:w-full max-lg:flex-col max-lg:items-stretch max-lg:gap-1 max-lg:px-5 max-lg:py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link block max-lg:rounded-lg max-lg:px-3 max-lg:py-2.5 max-lg:text-base"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="max-lg:hidden">
              <a
                href={
                  lang === "en"
                    ? "https://www.linkedin.com/in/rhyan-lemos-silveira/?locale=en-US"
                    : "https://www.linkedin.com/in/rhyan-lemos-silveira/"
                }
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-mint/40 hover:bg-white/10"
              >
                <img src="/img-home/contact/linkedin.png" alt="" className="h-4 w-4 align-middle" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:-mr-10">
          <button
            type="button"
            onClick={onToggleTerminal}
            aria-pressed={terminalOpen}
            aria-label={terminalOpen ? t.terminal.toggleClose : t.terminal.toggleOpen}
            title={terminalOpen ? t.terminal.toggleClose : t.terminal.toggleOpen}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-0 text-[0.76rem] font-semibold transition-colors xl:w-auto xl:px-3 ${
              terminalOpen
                ? "border-mint/40 bg-mint/15 text-mint"
                : "border-white/10 bg-white/5 text-muted hover:text-fg"
            }`}
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span className="hidden xl:inline">
              {terminalOpen ? t.terminal.shortClose : t.terminal.shortOpen}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            aria-label={motionEnabled ? t.motion.disable : t.motion.enable}
            title={motionEnabled ? t.motion.disable : t.motion.enable}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              motionEnabled
                ? "border-mint/40 bg-mint/15 text-mint"
                : "border-white/10 bg-white/5 text-muted hover:text-fg"
            }`}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </button>

          <div
            role="group"
            aria-label={t.language.label}
            className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-1.5 mr-0.5 hidden shrink-0 text-muted sm:block"
            >
              <path d="m5 8 6 6" />
              <path d="m4 14 6-6 2-3" />
              <path d="M2 5h12" />
              <path d="M7 2h1" />
              <path d="m22 22-5-10-5 10" />
              <path d="M14 18h6" />
            </svg>
            {languages.map((language) => (
              <button
                key={language}
                type="button"
                onClick={() => setLang(language)}
                aria-pressed={lang === language}
                className={`cursor-pointer rounded-full px-1.5 py-1 text-[0.72rem] font-bold uppercase tracking-wide transition-colors sm:px-2.5 ${
                  lang === language ? "bg-mint text-ink" : "text-muted hover:text-fg"
                }`}
              >
                {t.language[language]}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={menuOpen}
            className="hidden cursor-pointer flex-col justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 p-1.5 max-lg:flex sm:p-2"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`h-[2px] w-[24px] bg-white transition-transform duration-300 ${
                menuOpen ? "translate-y-[8px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-[24px] bg-white transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[2px] w-[24px] bg-white transition-transform duration-300 ${
                menuOpen ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
