import { countByStatus, projects } from "@/data/projects";

const stats = [
  { label: "Progetti", value: projects.length },
  { label: "Live", value: countByStatus("live") },
  { label: "In beta", value: countByStatus("beta") },
  { label: "In sviluppo", value: countByStatus("building") },
];

function Plus({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`absolute h-4 w-4 text-fg-subtle ${className}`}>
      <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative border-b border-line">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative px-6 pb-20 pt-24 text-center md:px-10 md:pb-28 md:pt-32">
        <h1 className="mx-auto max-w-4xl text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-fg sm:text-6xl md:text-[76px]">
          Tutti i miei progetti, in un unico posto.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-fg-muted">
          Web app, estensioni Chrome, app desktop e mobile che progetto e sviluppo da solo, dall&apos;idea al
          deploy.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#progetti"
            className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-medium text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
          >
            Esplora i progetti
          </a>
          <a
            href="https://github.com/gabrieleforestieri0912-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full border border-line-strong px-6 text-sm font-medium text-fg transition-colors hover:bg-ink-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
          >
            Profilo GitHub
          </a>
        </div>
      </div>

      <dl className="relative grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-6 py-6 md:px-10 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <dt className="text-sm text-fg-muted">{s.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-fg">{s.value}</dd>
          </div>
        ))}
        <Plus className="-left-2 -top-2" />
        <Plus className="-right-2 -top-2" />
      </dl>
    </section>
  );
}
