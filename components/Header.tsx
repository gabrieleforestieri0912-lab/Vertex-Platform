"use client";

import Image from "next/image";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";

export function Header() {
  const { t } = useLanguage();
  const links = [
    { label: t.navProjects, href: "#progetti" },
    { label: t.navAbout, href: "#chi-sono" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between border-x border-line px-6 md:px-10">
        <a href="#" className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-fg">
          <Image src="/vertex.png" alt="" width={28} height={28} className="rounded-md" priority />
          <span className="text-[17px] font-semibold tracking-tight text-fg">Vertex</span>
        </a>
        <nav aria-label={t.navMain} className="flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden h-9 items-center rounded-md px-3 text-sm text-fg-muted transition-colors hover:bg-ink-300 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-fg sm:inline-flex"
            >
              {l.label}
            </a>
          ))}
          <div className="ml-1">
            <LanguageSwitcher />
          </div>
          <a
            href="https://github.com/gabrieleforestieri0912-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex h-9 items-center rounded-full bg-fg px-4 text-sm font-medium text-black transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
