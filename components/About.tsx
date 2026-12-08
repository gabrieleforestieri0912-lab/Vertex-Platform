const focus = [
  "Portare AgentCloud dalla beta privata al lancio pubblico.",
  "Far crescere i prodotti live: Curriculuxe, InFolders, VoiceFlow, CaptionBoost, Resumari, Semplycode e Maxthenics.",
  "Chiudere le app mobile in Flutter: Videospot, Macrox e OmniHabit.",
];

const stack = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Supabase",
  "Stripe",
  "Resend",
  "Flutter",
  "Electron",
  "Vercel",
];

export function About() {
  return (
    <section id="chi-sono" aria-labelledby="chi-sono-title" className="scroll-mt-16 grid border-b border-line md:grid-cols-2">
      <div className="px-6 py-16 md:border-r md:border-line md:px-10 md:py-20">
        <h2 id="chi-sono-title" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
          Chi sono
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
          Sono Gabriele. Progetto e sviluppo prodotti digitali da solo, dall&apos;idea al deploy, e li pubblico
          sotto il nome Vertex.
        </p>
      </div>
      <div className="border-t border-line px-6 py-16 md:border-t-0 md:px-10 md:py-20">
        <h3 className="text-sm font-medium text-fg">Su cosa lavoro adesso</h3>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-fg-muted">
          {focus.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
              {f}
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-sm font-medium text-fg">Stack</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li key={s} className="rounded-md border border-line bg-ink-100 px-2.5 py-1 text-[13px] text-fg-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
