"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";

export type Locale = "it" | "en";

const STORAGE_KEY = "vertex-locale";

/** Timezone che consideriamo Italia: chi accede da qui vede l'italiano. */
const ITALY_TIMEZONES = new Set(["Europe/Rome", "Europe/Vatican", "Europe/San_Marino"]);

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "it";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "it" || stored === "en") return stored;
  } catch {
    /* storage non disponibile: si prosegue con l'auto-detect */
  }
  const navLang = window.navigator?.language || "";
  const isItalianLang = navLang.toLowerCase().startsWith("it");
  let timeZone = "";
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    timeZone = "";
  }
  // Lingua italiana o fuso orario italiano → italiano; altrimenti inglese.
  if (isItalianLang || ITALY_TIMEZONES.has(timeZone)) return "it";
  return "en";
}

const dict = {
  it: {
    navMain: "Principale",
    navProjects: "Progetti",
    navAbout: "Chi sono",
    heroTitle: "Tutti i miei progetti, in un unico posto.",
    heroSubtitle:
      "Web app, estensioni Chrome, app desktop e mobile che progetto e sviluppo da solo, dall'idea al deploy.",
    heroExplore: "Esplora i progetti",
    heroGithub: "Profilo GitHub",
    statProjects: "Progetti",
    statLive: "Live",
    statBeta: "In beta",
    statBuilding: "In sviluppo",
    projectsTitle: "Progetti",
    projectsSubtitle: "Clicca una card per aprire il sito del progetto.",
    filterLabel: "Filtra per stato",
    filterAll: "Tutti",
    openSite: (name: string) => `${name}: apri il sito`,
    openRepo: (name: string) => `${name}: apri la repo su GitHub`,
    aboutTitle: "Chi sono",
    aboutIntro:
      "Sono Gabriele. Progetto e sviluppo prodotti digitali da solo, dall'idea al deploy, e li pubblico sotto il nome Vertex.",
    aboutFocusTitle: "Su cosa lavoro adesso",
    aboutFocus: [
      "Portare AgentCloud dalla beta privata al lancio pubblico.",
      "Far crescere i prodotti live: Curriculuxe, InFolders, VoiceFlow, CaptionBoost, Resumari, Semplycode e Maxthenics.",
      "Chiudere le app mobile in Flutter: Videospot, Macrox e OmniHabit.",
    ],
    aboutStackTitle: "Stack",
    langLabel: "Lingua",
    langItalian: "Italiano",
    langEnglish: "English",
    switchToEnglish: "Passa all'inglese",
    switchToItalian: "Passa all'italiano",
  },
  en: {
    navMain: "Main",
    navProjects: "Projects",
    navAbout: "About",
    heroTitle: "All my projects, in one place.",
    heroSubtitle:
      "Web apps, Chrome extensions, desktop and mobile apps that I design and build solo, from idea to deploy.",
    heroExplore: "Explore projects",
    heroGithub: "GitHub profile",
    statProjects: "Projects",
    statLive: "Live",
    statBeta: "In beta",
    statBuilding: "In development",
    projectsTitle: "Projects",
    projectsSubtitle: "Click a card to open the project's website.",
    filterLabel: "Filter by status",
    filterAll: "All",
    openSite: (name: string) => `${name}: open the website`,
    openRepo: (name: string) => `${name}: open the GitHub repo`,
    aboutTitle: "About",
    aboutIntro:
      "I'm Gabriele. I design and build digital products solo, from idea to deploy, and publish them under the Vertex name.",
    aboutFocusTitle: "What I'm working on",
    aboutFocus: [
      "Taking AgentCloud from private beta to public launch.",
      "Growing the live products: Curriculuxe, InFolders, VoiceFlow, CaptionBoost, Resumari, Semplycode and Maxthenics.",
      "Shipping the Flutter mobile apps: Videospot, Macrox and OmniHabit.",
    ],
    aboutStackTitle: "Stack",
    langLabel: "Language",
    langItalian: "Italiano",
    langEnglish: "English",
    switchToEnglish: "Switch to English",
    switchToItalian: "Switch to Italian",
  },
};

export type Strings = (typeof dict)["it"];

const statusLabels: Record<ProjectStatus, Record<Locale, string>> = {
  live: { it: "Live", en: "Live" },
  beta: { it: "Beta", en: "Beta" },
  building: { it: "In sviluppo", en: "In development" },
};

const categoryLabels: Record<ProjectCategory, Record<Locale, string>> = {
  "Web app": { it: "Web app", en: "Web app" },
  Estensione: { it: "Estensione", en: "Extension" },
  Desktop: { it: "Desktop", en: "Desktop" },
  Mobile: { it: "Mobile", en: "Mobile" },
};

export function getStatusLabel(status: ProjectStatus, locale: Locale) {
  return statusLabels[status][locale];
}

export function getCategoryLabel(category: ProjectCategory, locale: Locale) {
  return categoryLabels[category][locale];
}

export function getProjectTagline(project: Project, locale: Locale) {
  return locale === "en" && project.taglineEn ? project.taglineEn : project.tagline;
}

interface LanguageContextValue {
  locale: Locale;
  t: Strings;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "it",
  t: dict.it,
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("it");
  const [ready, setReady] = useState(false);

  // Auto-detect da lingua del browser + fuso orario al primo mount.
  useEffect(() => {
    setLocaleState(detectInitialLocale());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* storage non disponibile */
    }
  }, [locale, ready]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  const value = useMemo(() => ({ locale, t: dict[locale], setLocale }), [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
