# Vertex

Landing/hub statica sotto cui operano i progetti indie di Gabriele (AgentCloud,
Curriculuxe, StackUp, ...). Una sola pagina: Hero + griglia progetti + footer.

Niente CMS, niente database, niente API: i progetti sono hardcoded in
`data/projects.ts`.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (design token in `tailwind.config.ts`)
- Nessuna dipendenza esterna oltre a Next/React/Tailwind

## Design

Stile Vercel/Next.js: fondo nero, font Geist (pacchetto `geist`), bordi
sottili al 10% di bianco, cornice centrale con bordi laterali e griglia di
card separate da linee di 1px. Ogni card porta l'identità del progetto con il
suo logo reale e il suo colore firma (campo `accent`, usato solo come
bagliore nell'anteprima). Tutta la card è un link al sito reale del progetto
(vercel.app) o, se non ha un sito, alla repo GitHub.

## Come aggiungere un progetto

Aggiungi una voce in `data/projects.ts` (nome, tagline, stato, categoria, url,
logo in `public/logos/`, `accent`, `stack`). Fine.

## Struttura

```
app/                  layout (font), pagina, OG image
components/
  Header, Hero, ProjectWall (filtro per stato + griglia), ProjectCard, About, Footer
data/projects.ts      elenco progetti
lib/                  types, cn
public/logos/         loghi dei progetti
```

## Deploy

Target: Vercel — **https://vertex-startup.vercel.app**. `NEXT_PUBLIC_SITE_URL` è già impostato a quel dominio in `app/layout.tsx` (fallback). Il push su `main` deploya automaticamente.

## Note operative

- L'OG image è generata da `app/opengraph-image.tsx` (placeholder): per
  sostituirla con un'immagine dedicata, eliminala e punta `openGraph.images` in
  `app/layout.tsx` a un file in `public/`.
- Se Next fallisce con `Failed to load SWC binary ... not a valid Win32
  application`, il binario nativo in `node_modules/@next/swc-*` è corrotto o
  troncato: `rm -rf node_modules && npm install`.
- `app/opengraph-image.tsx` gira su **runtime edge** di proposito: con il
  runtime node di `@vercel/og` la generazione fallisce su Windows
  (`TypeError: Invalid URL` dentro `fileURLToPath`). Lato Vercel (Linux) il
  runtime edge è comunque quello consigliato, ma la route risulta dinamica
  (`ƒ`) invece che statica.
