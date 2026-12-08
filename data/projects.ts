import type { Project, ProjectStatus } from "@/lib/types";

const GH = "https://github.com/gabrieleforestieri0912-lab";

/**
 * Tutti i progetti di Vertex. Descrizioni dai README, URL dai config
 * Vercel / README di ogni progetto, accento dai rispettivi globals.css.
 * L'ordine dell'array è l'ordine nella griglia.
 */
export const projects: Project[] = [
  {
    slug: "agentcloud",
    name: "AgentCloud",
    tagline:
      "Piattaforma di agenti AI per aziende: marketplace di agenti pronti al lancio, chat in streaming, CLI, app desktop, mobile ed estensione.",
    taglineEn:
      "AI agent platform for businesses: a marketplace of launch-ready agents, streaming chat, CLI, desktop, mobile and extension.",
    status: "beta",
    category: "Web app",
    url: "https://agentcloud.agency",
    logo: "/logos/agentcloud.png",
    accent: "#2E9BF7",
    stack: "Next.js",
    featured: true,
  },
  {
    slug: "curriculuxe",
    name: "Curriculuxe",
    tagline:
      "Crea, ottimizza e monitora il curriculum con l'AI: analisi ATS, versioni per ogni offerta e cover letter.",
    taglineEn:
      "Create, optimize and track your resume with AI: ATS analysis, a version for every job post and cover letters.",
    status: "live",
    category: "Web app",
    url: "https://curriculuxe.vercel.app",
    logo: "/logos/curriculuxe.png",
    accent: "#E879F9",
    stack: "Next.js",
  },
  {
    slug: "infolders",
    name: "InFolders",
    tagline:
      "Organizza le chat di ChatGPT, Gemini, Claude e Perplexity in cartelle annidate, con bookmark, prompt e sync cloud.",
    taglineEn:
      "Organize ChatGPT, Gemini, Claude and Perplexity chats into nested folders, with bookmarks, prompts and cloud sync.",
    status: "live",
    category: "Estensione",
    url: "https://infolders.vercel.app",
    logo: "/logos/infolders.png",
    accent: "#A855F7",
    stack: "Chrome MV3",
  },
  {
    slug: "voiceflow",
    name: "VoiceFlow",
    tagline:
      "Dettatura push-to-talk per Windows: tieni premuto Ctrl+Spazio, parla, rilascia. Il testo compare dove stai scrivendo.",
    taglineEn:
      "Push-to-talk dictation for Windows: hold Ctrl+Space, speak, release. The text appears wherever you're typing.",
    status: "live",
    category: "Desktop",
    url: "https://voiceflow-flax.vercel.app",
    logo: "/logos/voiceflow.png",
    accent: "#5EEAD4",
    stack: "Electron",
  },
  {
    slug: "captionboost",
    name: "CaptionBoost",
    tagline:
      "Sottotitoli AI su YouTube in tempo reale: traduzione istantanea, stile personalizzabile, privacy prima di tutto.",
    taglineEn:
      "Real-time AI subtitles on YouTube: instant translation, custom styling, privacy first.",
    status: "live",
    category: "Estensione",
    url: "https://captionboost.vercel.app",
    logo: "/logos/captionboost.png",
    accent: "#4C94FF",
    stack: "Chrome MV3",
  },
  {
    slug: "resumari",
    name: "Resumari",
    tagline:
      "Trascrizioni, riassunti e chat AI dai video YouTube, con estensione Chrome, server MCP e API pubblica.",
    taglineEn:
      "Transcripts, summaries and AI chat from YouTube videos, with a Chrome extension, MCP server and public API.",
    status: "live",
    category: "Web app",
    url: "https://resumari.vercel.app",
    logo: "/logos/resumari.png",
    accent: "#7B2FF7",
    stack: "Next.js",
  },
  {
    slug: "semplycode",
    name: "Semplycode",
    tagline:
      "Il co-pilota che spiega il codice: scompone la logica, trova i bug e insegna pattern migliori.",
    taglineEn:
      "The co-pilot that explains code: breaks down the logic, finds bugs and teaches better patterns.",
    status: "live",
    category: "Web app",
    url: "https://semplycode.vercel.app",
    logo: "/logos/semplycode.png",
    accent: "#10B981",
    stack: "Next.js",
  },
  {
    slug: "maxthenics",
    name: "Maxthenics",
    tagline:
      "Programmi di calisthenics su misura, tracking dei progressi e coaching 1:1 per sbloccare Front Lever e Planche.",
    taglineEn:
      "Tailored calisthenics programs, progress tracking and 1:1 coaching to unlock the Front Lever and Planche.",
    status: "live",
    category: "Web app",
    url: "https://maxthenics.vercel.app",
    logo: "/logos/maxthenics.png",
    accent: "#DC2626",
    stack: "Next.js",
  },
  {
    slug: "taskly",
    name: "Taskly",
    tagline:
      "Task, obiettivi, note e documenti con backlink in un unico workspace, con assistente AI. Web e desktop.",
    taglineEn:
      "Tasks, goals, notes and docs with backlinks in one workspace, with an AI assistant. Web and desktop.",
    status: "beta",
    category: "Web app",
    url: "https://taskly-productivity.vercel.app",
    logo: "/logos/taskly.png",
    accent: "#7B39FC",
    stack: "Next.js",
  },
  {
    slug: "stackup",
    name: "StackUp",
    tagline:
      "Impara a programmare con corsi, guide e percorsi di carriera, con dashboard dei progressi e certificati.",
    taglineEn:
      "Learn to code with courses, guides and career paths, with a progress dashboard and certificates.",
    status: "beta",
    category: "Web app",
    url: "https://stackup-room.vercel.app",
    logo: "/logos/stackup.png",
    accent: "#4DE0C9",
    stack: "Next.js",
  },
  {
    slug: "reskill",
    name: "Reskill",
    tagline:
      "Trasforma pagine web, video, PDF e post in Skill AI in Markdown, pronte per Cursor, Claude, ChatGPT e Copilot.",
    taglineEn:
      "Turn web pages, videos, PDFs and posts into Markdown AI Skills, ready for Cursor, Claude, ChatGPT and Copilot.",
    status: "beta",
    category: "Web app",
    url: "https://reskill-skill.vercel.app",
    logo: "/logos/reskill.png",
    accent: "#7FA3C9",
    stack: "Next.js",
  },
  {
    slug: "nexyflow",
    name: "Nexyflow",
    tagline:
      "Analisi social con l'AI per Instagram, TikTok e YouTube: metriche, competitor e strategie di crescita.",
    taglineEn:
      "AI social analytics for Instagram, TikTok and YouTube: metrics, competitors and growth strategies.",
    status: "beta",
    category: "Web app",
    url: "https://nexyflow.vercel.app",
    logo: "/logos/nexyflow.png",
    accent: "#E4405F",
    stack: "Next.js",
  },
  {
    slug: "savia",
    name: "S.A.V.I.A",
    tagline:
      "Assistente AI desktop con HUD in stile sci-fi: multi-provider, controllo vocale e comandi di sistema.",
    taglineEn:
      "Desktop AI assistant with a sci-fi HUD: multi-provider, voice control and system commands.",
    status: "beta",
    category: "Desktop",
    url: `${GH}/S.A.V.I.A`,
    logo: "/logos/savia.png",
    accent: "#22D3EE",
    stack: "Electron",
  },
  {
    slug: "omnihabit",
    name: "OmniHabit",
    tagline:
      "Abitudini che durano, un passo al giorno, con OmniMind: il coach AI che ti propone piani su misura.",
    taglineEn:
      "Habits that last, one step a day, with OmniMind: the AI coach that builds plans around you.",
    status: "beta",
    category: "Mobile",
    url: `${GH}/OmniHabit`,
    logo: "/logos/omnihabit.png",
    accent: "#8B5CF6",
    stack: "Flutter",
  },
  {
    slug: "mind-project",
    name: "Mind Project",
    tagline:
      "Coaching sulla mentalità e programmi di calisthenics: cambiare abitudini partendo dalla testa.",
    taglineEn:
      "Mindset coaching and calisthenics programs: changing habits starting from your head.",
    status: "building",
    category: "Web app",
    url: "https://mind-prjct.vercel.app",
    logo: "/logos/mind-project.png",
    accent: "#FFB400",
    stack: "Next.js",
  },
  {
    slug: "videospot",
    name: "Videospot",
    tagline:
      "L'audio di YouTube in background, anche a schermo bloccato: playlist, preferiti, timer e Android Auto.",
    taglineEn:
      "YouTube audio in the background, even with the screen locked: playlists, favorites, sleep timer and Android Auto.",
    status: "building",
    category: "Mobile",
    url: `${GH}/Videospot`,
    logo: "/logos/videospot.png",
    accent: "#7400FF",
    stack: "Flutter",
  },
  {
    slug: "macrox",
    name: "Macrox",
    tagline:
      "Conta calorie con l'AI: descrivi cosa hai mangiato e Macrox calcola calorie e macro, con diario e streak.",
    taglineEn:
      "AI calorie counter: describe what you ate and Macrox works out calories and macros, with a food diary and streaks.",
    status: "building",
    category: "Mobile",
    url: `${GH}/Macrox`,
    logo: "/logos/macrox.png",
    accent: "#6C63FF",
    stack: "Flutter",
  },
];

export const statusOrder: ProjectStatus[] = ["live", "beta", "building"];

export function countByStatus(status: ProjectStatus) {
  return projects.filter((p) => p.status === status).length;
}
