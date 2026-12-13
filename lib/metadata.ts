import type { Metadata } from "next";
import { baseUrl } from "@/app/sitemap";

/**
 * Canonical plus the RSS feed and the Markdown copy for agents. A page that
 * sets its own `alternates` replaces the layout's whole object, so every page
 * goes through this to keep the feed and Markdown links.
 */
export function alternates(path: string): Metadata["alternates"] {
  return {
    canonical: path,
    types: {
      "application/rss+xml": "/rss",
      "text/markdown": "/index.md",
    },
  };
}

/** Share card (Open Graph and X) for a page, with its own /og image. */
export function socialCard(
  title: string,
  description: string,
  path: string
): Pick<Metadata, "openGraph" | "twitter"> {
  const image = `${baseUrl}/og?title=${encodeURIComponent(title)}`;
  return {
    openGraph: {
      title,
      description,
      url: `${baseUrl}${path}`,
      siteName: "unlux",
      locale: "en_US",
      type: "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@whyunlux",
      images: [image],
    },
  };
}
