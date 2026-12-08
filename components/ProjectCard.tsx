"use client";

import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { getCategoryLabel, getProjectTagline, getStatusLabel, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";

const stateDot: Record<Project["status"], string> = {
  live: "bg-state-live",
  beta: "bg-state-beta",
  building: "bg-state-building",
};

/** "https://curriculuxe.vercel.app" → "curriculuxe.vercel.app" */
function prettyUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "").replace("github.com/gabrieleforestieri0912-lab/", "github.com/…/");
}

/**
 * Card in stile template gallery di Vercel. Tutta la card è il link al sito
 * reale del progetto. L'identità del progetto arriva dal suo logo e dal suo
 * colore firma, usato solo come bagliore discreto nell'anteprima.
 */
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { locale, t } = useLanguage();
  const isRepo = project.url.includes("github.com");
  const featured = project.featured;

  // Lo spotlight segue il cursore: aggiorna due variabili CSS, niente re-render.
  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isRepo ? t.openRepo(project.name) : t.openSite(project.name)}
      onMouseMove={onMove}
      style={{ ["--accent" as string]: project.accent, animationDelay: `${Math.min(index, 10) * 55}ms` }}
      className={cn(
        "card-enter group relative isolate flex flex-col overflow-hidden bg-ink outline-none transition-colors duration-300 hover:bg-ink-100 focus-visible:bg-ink-100 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fg",
        featured && "md:col-span-2",
      )}
    >
      {/* Spotlight color firma sotto il cursore */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 14%, transparent), transparent 60%)",
        }}
      />
      {/* Filo luminoso in alto */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />

      {/* Anteprima */}
      <div
        className={cn(
          "relative m-3 mb-0 overflow-hidden rounded-lg border border-line bg-ink-100 transition-[border-color,box-shadow] duration-300 group-hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] group-hover:shadow-[0_0_0_1px_color-mix(in_srgb,var(--accent)_20%,transparent),0_20px_60px_-25px_var(--accent)]",
          featured ? "aspect-[16/7.6]" : "aspect-[16/10]",
        )}
      >
        <div aria-hidden className="dot-grid absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(60% 70% at 50% 100%, color-mix(in srgb, var(--accent) 38%, transparent), transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }} />
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={cn(
              "grid place-items-center rounded-2xl border border-line-strong bg-black/60 shadow-[0_8px_40px_-8px_var(--accent)] backdrop-blur transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.07] group-hover:shadow-[0_16px_60px_-6px_var(--accent)]",
              featured ? "h-28 w-28" : "h-20 w-20",
            )}
          >
            <Image
              src={project.logo}
              alt=""
              width={featured ? 72 : 52}
              height={featured ? 72 : 52}
              className="object-contain"
              style={{ width: featured ? 72 : 52, height: featured ? 72 : 52 }}
            />
          </div>
        </div>
        <span className="absolute right-3 top-3 grid h-8 w-8 translate-y-1 place-items-center rounded-full border border-line bg-black/60 text-fg opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
        </span>
      </div>

      {/* Testo */}
      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className={cn("font-semibold tracking-tight text-fg", featured ? "text-2xl" : "text-[17px]")}>{project.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs text-fg-muted">
            <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", stateDot[project.status])} />
            {getStatusLabel(project.status, locale)}
          </span>
        </div>
        <p className={cn("mt-2 text-sm leading-relaxed text-fg-muted", featured ? "max-w-xl" : "line-clamp-2")}>
          {getProjectTagline(project, locale)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px]">
          <span className="flex min-w-0 items-center gap-1.5 text-fg-subtle transition-colors group-hover:text-fg">
            {isRepo ? <GitHubIcon className="h-3.5 w-3.5 shrink-0" /> : <Globe aria-hidden className="h-3.5 w-3.5 shrink-0" />}
            <span className="truncate font-mono text-[12px]">{prettyUrl(project.url)}</span>
          </span>
          <span className="shrink-0 text-fg-subtle">
            {getCategoryLabel(project.category, locale)} / {project.stack}
          </span>
        </div>
      </div>
    </a>
  );
}
