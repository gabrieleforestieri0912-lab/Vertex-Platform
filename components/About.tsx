"use client";

import { useLanguage } from "@/lib/i18n";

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
  const { t } = useLanguage();
  return (
    <section id="chi-sono" aria-labelledby="chi-sono-title" className="scroll-mt-16 grid border-b border-line md:grid-cols-2">
      <div className="px-6 py-16 md:border-r md:border-line md:px-10 md:py-20">
        <h2 id="chi-sono-title" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
          {t.aboutTitle}
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
          {t.aboutIntro}
        </p>
      </div>
      <div className="border-t border-line px-6 py-16 md:border-t-0 md:px-10 md:py-20">
        <h3 className="text-sm font-medium text-fg">{t.aboutFocusTitle}</h3>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-fg-muted">
          {t.aboutFocus.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
              {f}
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-sm font-medium text-fg">{t.aboutStackTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li key={s} className="rounded-md border border-line bg-ink-100 px-2.5 py-1 text-[13px] text-fg-muted transition-colors duration-200 hover:border-line-strong hover:text-fg">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
