import type { NextConfig } from "next";

// Pages removed in the redesign (docs/redesign.md) send visitors home rather
// than to a 404, in case old links are still around.
const removed = ["/todo", "/currently-reading", "/private/:path*", "/sign-in/:path*", "/sign-up/:path*"];

const renamedProjects: Record<string, string> = {
  "skillion-ai-labs": "voice-agent-and-ai-diagnostic",
  "skillion-ai-labs-cms": "company-sites-content-system",
  "skillion-bikes": "cycling-case-study-site",
};

// Outside hosts the pages talk to: PostHog (analytics and its recorder),
// Lanyard (the Discord line) and Vercel's analytics scripts. Next and
// next-themes inject inline scripts, hence 'unsafe-inline' for scripts.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://us-assets.i.posthog.com https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com https://api.lanyard.rest",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  // The OG image route reads the PDF fonts at request time
  outputFileTracingIncludes: { "/og": ["./lib/cv-fonts/*.ttf"] },
  async headers() {
    // next dev needs eval, so the CSP applies to production builds only. The
    // CV PDFs skip it so browser PDF viewers aren't affected.
    if (process.env.NODE_ENV !== "production") return [];
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/((?!resume\\.pdf$|devops\\.pdf$).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
  async redirects() {
    return [
      ...removed.map((source) => ({ source, destination: "/", permanent: true })),
      // Company-website projects were renamed by what they do
      ...Object.entries(renamedProjects).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: `/projects/${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
