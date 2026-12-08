import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { statusLabel } from "@/data/projects";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";

const stateDot: Record<Project["status"], string> = {
  live: "bg-state-live",
  beta: "bg-state-beta",
  building: "bg-state-building",
};

function GithubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** "https://curriculuxe.vercel.app" → "curriculuxe.vercel.app" */
function prettyUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "").replace("github.com/gabrieleforestieri0912-lab/", "github.com/…/");
}

/**
 * Card in stile template gallery di Vercel. Tutta la card è il link al sito
 * reale del progetto. L'identità del progetto arriva dal suo logo e dal suo
 * colore firma, usato solo come bagliore discreto nell'anteprima.
 */
export function ProjectCard({ project }: { project: Project }) {
  const isRepo = project.url.includes("github.com");
  const featured = project.featured;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name}: apri ${isRepo ? "la repo su GitHub" : "il sito"}`}
      style={{ ["--accent" as string]: project.accent }}
      className={cn(
        "group relative flex flex-col bg-ink outline-none transition-colors duration-200 hover:bg-ink-100 focus-visible:bg-ink-100 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fg",
        featured && "md:col-span-2",
      )}
    >
      {/* Anteprima */}
      <div className={cn("relative m-3 mb-0 overflow-hidden rounded-lg border border-line bg-ink-100", featured ? "aspect-[16/7.6]" : "aspect-[16/10]")}>
        <div aria-hidden className="dot-grid absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(60% 70% at 50% 100%, color-mix(in srgb, var(--accent) 38%, transparent), transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }} />
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={cn(
              "grid place-items-center rounded-2xl border border-line-strong bg-black/60 shadow-[0_8px_40px_-8px_var(--accent)] backdrop-blur transition-transform duration-300 group-hover:-translate-y-1",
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
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-line bg-black/60 text-fg-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Testo */}
      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className={cn("font-semibold tracking-tight text-fg", featured ? "text-2xl" : "text-[17px]")}>{project.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs text-fg-muted">
            <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", stateDot[project.status])} />
            {statusLabel[project.status]}
          </span>
        </div>
        <p className={cn("mt-2 text-sm leading-relaxed text-fg-muted", featured ? "max-w-xl" : "line-clamp-2")}>
          {project.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px]">
          <span className="flex min-w-0 items-center gap-1.5 text-fg-subtle transition-colors group-hover:text-fg">
            {isRepo ? <GithubMark className="h-3.5 w-3.5 shrink-0" /> : <Globe aria-hidden className="h-3.5 w-3.5 shrink-0" />}
            <span className="truncate font-mono text-[12px]">{prettyUrl(project.url)}</span>
          </span>
          <span className="shrink-0 text-fg-subtle">
            {project.category} / {project.stack}
          </span>
        </div>
      </div>
    </a>
  );
}
