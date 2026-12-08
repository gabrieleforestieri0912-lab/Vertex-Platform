import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

/**
 * URL di produzione confermato. In locale e nei preview deployment resta
 * valido l'override con NEXT_PUBLIC_SITE_URL; quando attiveremo un custom
 * domain basterà aggiornare il fallback qui sotto.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vertex-startup.vercel.app";

const title = "Vertex — I progetti indipendenti di Gabriele";
const description =
  "Tutti i progetti di Gabriele in un posto solo: web app, estensioni Chrome, app desktop e mobile. Cosa è live, in beta e in cantiere.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Vertex",
    title,
    description,
    url: "/",
    // L'immagine arriva da app/opengraph-image.tsx (placeholder 1200x630).
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-ink font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {/*
         * Telemetria Vercel: attive solo sui deployment Vercel (no-op in
         * locale), senza cookie e senza chiavi da configurare.
         */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
