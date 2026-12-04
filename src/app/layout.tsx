import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Figtree, JetBrains_Mono, Ubuntu } from "next/font/google";
import { LOCALE, METADATA_TEXTS, OG_LOCALE, ROBOTS_METADATA, THEME_COLOR } from "@/constants";
import "@/styles/main.scss";

const bodyFont = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const headingFont = Ubuntu({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-heading",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: METADATA_TEXTS.title,
  description: METADATA_TEXTS.description,
  // La imagen sale de `opengraph-image.tsx`; aquí el título y el formato de la tarjeta.
  openGraph: {
    type: "website",
    title: METADATA_TEXTS.title,
    description: METADATA_TEXTS.description,
    siteName: METADATA_TEXTS.siteName,
    locale: OG_LOCALE,
  },
  twitter: {
    card: "summary_large_image",
    title: METADATA_TEXTS.title,
    description: METADATA_TEXTS.description,
  },
  // Herramienta interna: fuera de los buscadores.
  robots: ROBOTS_METADATA,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: THEME_COLOR,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={LOCALE}
      className={`${bodyFont.variable} ${headingFont.variable} ${monoFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
