import type { Metadata } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// To change fonts, swap these three imports for any Google Font and keep the variable names.
const display = Instrument_Serif({ variable: "--nf-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const sans = Geist({ variable: "--nf-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--nf-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name}: ${site.tagline}`,
  description: site.description,
  ...(site.url && { metadataBase: new URL(site.url) }),
  openGraph: { title: site.name, description: site.description, siteName: site.name, type: "website" },
};

const t = site.theme;
const theme = {
  "--color-paper": t.paper,
  "--color-paper-deep": t.paperDeep,
  "--color-ink": t.ink,
  "--color-ink-soft": t.inkSoft,
  "--color-accent": t.accent,
  "--color-accent-deep": t.accentDeep,
  "--color-tint": t.tint,
  "--color-highlight": t.highlight,
} as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} style={theme}>
      <body>{children}</body>
    </html>
  );
}
