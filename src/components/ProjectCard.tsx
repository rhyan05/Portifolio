import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { useMotion } from "../hooks/useMotion";
import { youtubeId, youtubePreviewUrl } from "../lib/youtube";
import type { Project } from "../types";
import { Spinner } from "./Spinner";

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const { enabled: motionEnabled } = useMotion();
  const [loaded, setLoaded] = useState(false);
  const [previewActive, setPreviewActive] = useState(false);
  const hoverTimer = useRef<number | null>(null);
  const videoId = youtubeId(project.demo);

  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  useEffect(() => () => clearHoverTimer(), []);

  const handlePreviewEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (!videoId || event.pointerType !== "mouse" || !motionEnabled) return;
    clearHoverTimer();
    hoverTimer.current = window.setTimeout(() => setPreviewActive(true), 200);
  };

  const handlePreviewLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    clearHoverTimer();
    setPreviewActive(false);
  };

  return (
    <article className="group glass flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/30 hover:shadow-[0_24px_60px_-28px_rgba(46,242,182,0.5)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent opacity-80"
        />
        {!loaded && (
          <span className="absolute inset-0 z-10 flex items-center justify-center">
            <Spinner />
          </span>
        )}
        {videoId && previewActive && (
          // ponytail: iframe is recreated on each hover; cache/preload the player if reload cost becomes noticeable.
          <iframe
            key={videoId}
            src={youtubePreviewUrl(videoId, project.preview?.start, project.preview?.end)}
            title={`${t.projects.preview} - ${project.title}`}
            allow="autoplay; encrypted-media"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full border-0"
          />
        )}
        <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-white/15 bg-night/70 px-3 py-1 text-[0.7rem] font-medium text-mint backdrop-blur-md">
          {t.projects.filters[project.category]}
        </span>

        {videoId ? (
          <button
            type="button"
            onPointerEnter={handlePreviewEnter}
            onPointerLeave={handlePreviewLeave}
            onClick={() => {
              clearHoverTimer();
              setPreviewActive((active) => !active);
            }}
            aria-label={`${previewActive ? t.projects.closePreview : t.projects.previewAria} ${project.title}`}
            aria-pressed={previewActive}
            className="absolute inset-0 z-20 flex cursor-pointer items-end justify-end p-4 focus-visible:outline-offset-[-3px]"
          >
            <span
              className={`pointer-events-none inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.72rem] font-semibold shadow-lg backdrop-blur-md transition-colors ${
                previewActive
                  ? "border-mint/60 bg-mint text-ink"
                  : "border-white/15 bg-night/80 text-mint"
              }`}
            >
              {previewActive ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.29-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
                </svg>
              )}
              {previewActive ? t.projects.closePreviewShort : t.projects.preview}
            </span>
          </button>
        ) : (
          project.demo && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.projects.openDemo} ${project.title}`}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink shadow-[0_0_30px_-4px_rgba(46,242,182,0.8)] transition-transform hover:scale-110"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15,3 21,3 21,9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          )
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-[1.2rem] font-semibold leading-snug text-fg">{project.title}</h3>
        <p className="flex-1 text-[0.92rem] leading-relaxed text-muted">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-mint/20 bg-mint/10 px-2.5 py-0.5 text-[0.72rem] font-medium text-mint"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-4 border-t border-white/5 pt-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-fg/80 transition-colors hover:text-mint"
            >
              <img src="/img-home/contact/github.png" alt="" className="h-4 w-4 brightness-0 invert" />
              {t.projects.sourceCode}
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[0.85rem] font-semibold text-mint transition-colors hover:text-mint-strong"
            >
              {t.projects.demo}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7,7 17,7 17,17" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
