import type { NextConfig } from "next";

// Pages removed in the redesign (docs/redesign.md) send visitors home rather
// than to a 404, in case old links are still around.
const removed = ["/todo", "/currently-reading", "/private/:path*", "/sign-in/:path*", "/sign-up/:path*"];

const nextConfig: NextConfig = {
  output: "standalone",
  // The OG image route reads the PDF fonts at request time
  outputFileTracingIncludes: { "/og": ["./lib/cv-fonts/*.ttf"] },
  async redirects() {
    return removed.map((source) => ({ source, destination: "/", permanent: true }));
  },
};

export default nextConfig;
