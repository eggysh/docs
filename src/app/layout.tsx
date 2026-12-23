/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import type { Metadata, Viewport } from "next"
import { Geist_Mono, Outfit } from "next/font/google"

import "@/app/globals.css"
import { cn } from "@/lib/utils"
import { AppProviders } from "@/components/app-providers"
import {
  APP_VERSION,
  getSiteUrl,
  isIndexingAllowed,
  resolveRuntimeStageLabel,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site-config"

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
}

const canIndex = isIndexingAllowed(resolveRuntimeStageLabel(), APP_VERSION)

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Muhammad Rendra", url: "https://github.com/mnrendra" }],
  creator: "Muhammad Rendra",
  publisher: SITE_NAME,
  category: "developer documentation",
  robots: canIndex
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-font-sans="outfit"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "w-full max-w-full overflow-x-clip scroll-smooth bg-background antialiased font-sans has-data-[variant=inset]:bg-sidebar",
        outfit.variable,
        fontMono.variable
      )}
    >
      <body className="min-h-screen w-full max-w-full overflow-x-clip bg-background text-foreground selection:bg-primary/20 selection:text-primary has-data-[variant=inset]:bg-sidebar">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-4xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
