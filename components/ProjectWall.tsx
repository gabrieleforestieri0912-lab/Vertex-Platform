"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, statusOrder } from "@/data/projects";
import { getStatusLabel, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import type { ProjectStatus } from "@/lib/types";

type Filter = ProjectStatus | "all";

export function ProjectWall() {
  const [filter, setFilter] = useState<Filter>("all");
  const { locale, t } = useLanguage();

  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: t.filterAll, count: projects.length },
    ...statusOrder.map((s) => ({
      value: s,
      label: getStatusLabel(s, locale),
      count: projects.filter((p) => p.status === s).length,
    })),
  ];

  const visible = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section id="progetti" aria-labelledby="progetti-title" className="scroll-mt-16 border-b border-line">
      <div className="flex flex-col gap-5 border-b border-line px-6 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <h2 id="progetti-title" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
            {t.projectsTitle}
          </h2>
          <p className="mt-2 text-fg-muted">{t.projectsSubtitle}</p>
        </div>
        <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-1 rounded-lg border border-line bg-ink-100 p-1">
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={filter === o.value}
              onClick={() => setFilter(o.value)}
              className={cn(
                "h-8 rounded-md px-3 text-sm transition-all duration-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fg",
                filter === o.value ? "bg-ink-300 text-fg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]" : "text-fg-muted hover:bg-ink-200 hover:text-fg",
              )}
            >
              {o.label} <span className="tabular-nums text-fg-subtle">{o.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* gap-px su sfondo "line": i bordi tra le card sono il fondo che traspare */}
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={`${filter}-${project.slug}`} project={project} index={i} />
        ))}
        {/* riempie l'ultima riga così la griglia resta chiusa */}
        {Array.from({ length: (3 - (visible.reduce((n, p) => n + (p.featured ? 2 : 1), 0) % 3)) % 3 }).map((_, i) => (
          <div key={i} aria-hidden className="hidden bg-ink lg:block" />
        ))}
      </div>
    </section>
  );
}
