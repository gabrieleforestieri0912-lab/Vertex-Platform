export type ProjectStatus = "live" | "beta" | "building";

export type ProjectCategory = "Web app" | "Estensione" | "Desktop" | "Mobile";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** Descrizione in inglese, mostrata quando la lingua è EN. */
  taglineEn: string;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Sito reale (vercel.app) o, se il progetto non ha un sito, la repo GitHub. */
  url: string;
  /** Logo in /public/logos. */
  logo: string;
  /** Colore firma preso dal sito/app del progetto: usato solo nel bagliore dell'anteprima. */
  accent: string;
  /** Tecnologia principale, mostrata come etichetta. */
  stack: string;
  /** Una sola card in evidenza, larga due colonne. */
  featured?: boolean;
}
