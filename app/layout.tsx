import "./global.css";
import "./statement.css";
import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { bdoGrotesk } from "@/app/lib/fonts";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeColorSync } from "@/components/theme-color-sync";
import { profile } from "@/lib/profile";
import { baseUrl } from "./sitemap";

export const viewport: Viewport = {
  // Light by default; dark follows the system. ThemeColorSync handles the toggle.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#16181b" },
  ],
};

const siteDescription = profile.description;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  icons: {
    // app/favicon.ico is linked by Next itself.
    icon: [{ url: "/icon.png", type: "image/png", sizes: "96x96" }],
    apple: "/apple-touch-icon.png",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss",
      "text/markdown": "/index.md",
    },
  },
  openGraph: {
    title: "unlux",
    description: siteDescription,
    url: baseUrl,
    siteName: "unlux",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og?title=Lakshay Choudhary",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "unlux",
    description: siteDescription,
    creator: "@whyunlux",
    images: ["/og?title=Lakshay Choudhary"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const AppShell = (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ThemeColorSync />
      <div className="st-page">
        <SiteHeader />
        {/* Crossfades the page content on navigation (global.css) */}
        <ViewTransition update="page" default="none">
          <div>
            {children}
            <SiteFooter />
          </div>
        </ViewTransition>
      </div>
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  );

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={bdoGrotesk.variable}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        {AppShell}
      </body>
    </html>
  );
}
