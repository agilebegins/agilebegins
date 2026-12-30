import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { env } from "@/lib/env";
import { Anton, Newsreader, Plus_Jakarta_Sans, Space_Mono, Yesteryear, Geist } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import Navbar from "@/components/home/Navbar";
import { Analytics } from "@vercel/analytics/next"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});
const calSans = localFont({
  src: "../assets/fonts/cal-sans-latin-400-normal.ttf",
  variable: "--font-cal-sans",
  weight: "400",
  style: "normal",
  adjustFontFallback: "Arial",
  preload: true,
  display: "swap",
});

/* Self-hosted, optimized design-system fonts. Exposing CSS variables so the
   @utility rules in globals.css can reference them reliably. */
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});
const newsreader = Newsreader({
  variable: "--font-newsreader",
  weight: ["400", "700"],
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  weight: "variable",
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});
const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});
const yesteryear = Yesteryear({
  variable: "--font-yesteryear",
  weight: ["400"],
  adjustFontFallback: true,
  preload: true,
  display: "swap",
});

const siteName = "Agile Begins";
const description =
  "Practical live workshops for ambitious students — build real projects, sharpen in-demand skills, and get career-ready.";

export const metadata: Metadata = {
  // Absolute base so OG/canonical URLs resolve on the production domain.
  metadataBase: new URL(env.appUrl()),
  title: {
    default: `${siteName} — Practical workshops for students`,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  icons: [
    // Browser-tab favicon (web-only app — no Apple / Android app variants).
    { rel: "icon", type: "image/svg+xml", url: "/favicon.svg" },
    { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
    { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
    { rel: "icon", url: "/favicon.ico" },
  ],
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — Practical workshops for students`,
    description,
    url: env.appUrl(),
    images: ["/logos/main-icon.png"],
  },
  twitter: {
    card: "summary",
    title: `${siteName} — Practical workshops for students`,
    description,
    images: ["/logos/main-icon.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable, calSans.variable, anton.variable, newsreader.variable, plusJakartaSans.variable, spaceMono.variable, yesteryear.variable)}>
      <body suppressHydrationWarning>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
