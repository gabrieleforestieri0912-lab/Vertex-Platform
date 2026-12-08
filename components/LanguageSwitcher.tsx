"use client";

import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/** Selettore IT/EN in stile segmented control Geist. */
export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div role="group" aria-label={t.langLabel} className="flex items-center rounded-md border border-line bg-ink-100 p-0.5">
      {(["it", "en"] as const).map((code) => {
        const active = locale === code;
        const fullLabel = code === "it" ? t.langItalian : t.langEnglish;
        const title = code === "it" ? t.switchToItalian : t.switchToEnglish;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            aria-label={active ? fullLabel : title}
            title={active ? fullLabel : title}
            className={cn(
              "inline-flex h-7 min-w-8 items-center justify-center rounded px-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-fg",
              active ? "bg-ink-300 text-fg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]" : "text-fg-subtle hover:text-fg",
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
