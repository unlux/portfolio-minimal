import "./global.css";
import "./statement.css";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ClerkProvider } from "@clerk/nextjs";
import { MotionConfig } from "motion/react";
import { bdoGrotesk, Inter } from "@/app/lib/fonts";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeColorSync } from "@/components/theme-color-sync";
import { getValidClerkPublishableKey } from "@/lib/clerk";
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
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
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

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clerkPublishableKey = getValidClerkPublishableKey();

  const AppShell = (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ThemeColorSync />
      {/* reducedMotion="user" makes every motion/react component drop
          transform/layout animations (keeping opacity) when the OS asks. */}
      <MotionConfig reducedMotion="user">
        <div className="st-page">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <Analytics />
        <SpeedInsights />
      </MotionConfig>
    </ThemeProvider>
  );

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cx(bdoGrotesk.variable, GeistSans.variable, GeistMono.variable, Inter.variable)}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        {clerkPublishableKey ? (
          <ClerkProvider publishableKey={clerkPublishableKey}>{AppShell}</ClerkProvider>
        ) : (
          AppShell
        )}
      </body>
    </html>
  );
}
