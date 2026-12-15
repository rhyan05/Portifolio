import { useEffect, useMemo, useRef, useState } from "react";
import { certifications, certificationTotal } from "../data/certifications";
import { useShowMore } from "../hooks/useShowMore";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Certification, CertificationCategory } from "../types";
import { Lightbox } from "./Lightbox";
import { SectionHeader } from "./SectionHeader";
import { ShowMoreButton } from "./ShowMoreButton";

type CategoryGroup = "all" | "cloud" | "security" | "dev-ai" | "management-language";

const institutionOf = (issuer: string) => issuer.split("·")[0].trim();

const categoryMatches = (category: CertificationCategory, group: CategoryGroup) => {
  switch (group) {
    case "all":
      return true;
    case "cloud":
      return category === "cloud";
    case "security":
      return category === "security";
    case "dev-ai":
      return category === "development" || category === "ai";
    case "management-language":
      return category === "management" || category === "language";
  }
};

function InstitutionSelect({
  value,
  options,
  allLabel,
  onChange,
}: {
  value: string;
  options: string[];
  allLabel: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = value === "all" ? allLabel : value;
  const choices = [{ value: "all", label: allLabel }, ...options.map((name) => ({ value: name, label: name }))];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 pl-4 pr-3 text-[0.82rem] font-semibold text-fg outline-none transition-colors hover:border-mint/30 hover:bg-white/10 focus:border-mint/50"
      >
        <span className="max-w-[170px] truncate">{current}</span>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-40 mt-2 max-h-64 w-56 overflow-auto rounded-2xl border border-white/10 bg-night/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          {choices.map((choice) => (
            <li key={choice.value}>
              <button
                type="button"
                role="option"
                aria-selected={choice.value === value}
                onClick={() => {
                  onChange(choice.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[0.82rem] font-medium transition-colors ${
                  choice.value === value
                    ? "bg-mint/10 text-mint"
                    : "text-fg/85 hover:bg-white/10 hover:text-fg"
                }`}
              >
                <span className="truncate">{choice.label}</span>
                {choice.value === value && (
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0">
                    <polyline points="20,6 9,17 4,12" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Certifications() {
  const { lang, t } = useLanguage();
  const linkedinUrl =
    lang === "en"
      ? "https://www.linkedin.com/in/rhyan-lemos-silveira/details/certifications/?locale=en-US"
      : "https://www.linkedin.com/in/rhyan-lemos-silveira/details/certifications/";
  const [preview, setPreview] = useState<Certification | null>(null);
  const [category, setCategory] = useState<CategoryGroup>("all");
  const [institution, setInstitution] = useState("all");
  const items = certifications[lang];

  const filters: { value: CategoryGroup; label: string }[] = [
    { value: "all", label: t.certifications.filters.all },
    { value: "cloud", label: t.certifications.filters.cloud },
    { value: "security", label: t.certifications.filters.security },
    { value: "dev-ai", label: t.certifications.filters.devAi },
    { value: "management-language", label: t.certifications.filters.managementLanguage },
  ];

  const categoryItems = useMemo(
    () => items.filter((cert) => categoryMatches(cert.category, category)),
    [category, items],
  );

  const institutions = useMemo(
    () =>
      [...new Set(categoryItems.map((cert) => institutionOf(cert.issuer)))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [categoryItems],
  );

  const filtered = useMemo(
    () =>
      categoryItems.filter(
        (cert) => institution === "all" || institutionOf(cert.issuer) === institution,
      ),
    [categoryItems, institution],
  );

  const { visible, expanded, hasMore, toggle, reset } = useShowMore(filtered.length, 8);

  if (items.length === 0) return null;

  return (
    <section id="certifications" className="section-shell bg-night">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full bg-magenta/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5">
        <SectionHeader
          eyebrow={t.certifications.eyebrow}
          title={t.certifications.title}
          subtitle={
            <>
              {t.certifications.selection} {certificationTotal}+ {t.certifications.countLabel}{" "}
              {t.certifications.on}{" "}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-mint underline-offset-4 hover:underline"
              >
                {t.certifications.linkedin}
              </a>
              .
            </>
          }
        />

        <div
          className="relative z-30 mb-10 flex flex-col items-center gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between"
          data-reveal
        >
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => {
                  setCategory(filter.value);
                  setInstitution("all");
                  reset();
                }}
                className={`filter-pill ${category === filter.value ? "filter-pill-active" : ""}`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
              {t.certifications.institution}
            </span>
            <InstitutionSelect
              value={institution}
              options={institutions}
              allLabel={t.certifications.allInstitutions}
              onChange={(next) => {
                setInstitution(next);
                reset();
              }}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-reveal>
          {filtered.slice(0, visible).map((cert) => (
            <article
              key={cert.title}
              className="group glass flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/30 hover:shadow-[0_24px_60px_-28px_rgba(46,242,182,0.5)]"
            >
              <button
                type="button"
                onClick={() => setPreview(cert)}
                aria-label={`${t.certifications.enlarge} ${cert.title}`}
                className="flex flex-1 cursor-zoom-in flex-col gap-1.5 p-5 text-left"
              >
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-mint">
                  {cert.issuer}
                </span>
                <h3 className="text-[1.02rem] font-semibold leading-snug text-fg">{cert.title}</h3>
                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                  <span className="text-[0.8rem] text-muted">{cert.year}</span>
                  <span className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-mint transition-colors group-hover:text-mint-strong">
                    {t.certifications.viewCertificate}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center text-muted">{t.certifications.empty}</p>
        )}

        {hasMore && <ShowMoreButton expanded={expanded} onToggle={toggle} />}

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary bg-gradient-to-r from-mint via-mint-strong to-mint text-[1.05rem] font-bold shadow-[0_0_36px_-6px_rgba(46,242,182,0.95)] ring-2 ring-mint-strong/60 hover:scale-[1.03]"
          >
            {t.certifications.viewAllPrefix} {certificationTotal}+ {t.certifications.viewAllSuffix}
          </a>
        </div>
      </div>

      <Lightbox
        image={preview ? { src: preview.image, alt: preview.title } : null}
        onClose={() => setPreview(null)}
      />
    </section>
  );
}
