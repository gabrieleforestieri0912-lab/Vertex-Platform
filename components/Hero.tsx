"use client";

import { countByStatus, projects } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";

function Plus({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`absolute h-4 w-4 text-fg-subtle ${className}`}>
      <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const stats = [
    { label: t.statProjects, value: projects.length },
    { label: t.statLive, value: countByStatus("live") },
    { label: t.statBeta, value: countByStatus("beta") },
    { label: t.statBuilding, value: countByStatus("building") },
  ];

  return (
    <section className="relative border-b border-line">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative px-6 pb-20 pt-24 text-center md:px-10 md:pb-28 md:pt-32">
        <h1 className="rise mx-auto max-w-4xl text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-fg sm:text-6xl md:text-[76px]">
          {t.heroTitle}
        </h1>
        <p style={{ animationDelay: "120ms" }} className="rise mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-fg-muted">
          {t.heroSubtitle}
        </p>
        <div style={{ animationDelay: "240ms" }} className="rise mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#progetti"
            className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-black transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_30px_-6px_rgba(255,255,255,0.35)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
          >
            {t.heroExplore}
          </a>
          <a
            href="https://github.com/gabrieleforestieri0912-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full border border-line-strong px-6 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-ink-300 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
          >
            {t.heroGithub}
          </a>
        </div>
      </div>

      <dl className="relative grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{ animationDelay: `${320 + i * 70}ms` }}
            className={`rise group/stat px-6 py-6 transition-colors duration-300 hover:bg-ink-100 md:px-10 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <dt className="text-sm text-fg-muted transition-colors group-hover/stat:text-fg">{s.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-fg">{s.value}</dd>
          </div>
        ))}
        <Plus className="-left-2 -top-2" />
        <Plus className="-right-2 -top-2" />
      </dl>
    </section>
  );
}
