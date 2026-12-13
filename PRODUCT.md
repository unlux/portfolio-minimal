# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. Recruiters skimming candidates, often for under a minute, usually at a desk with many tabs open, and the AI agents that screen candidates for them by reading the page or its machine-readable versions.
2. Other developers who arrive from GitHub, X or a blog post and want to see what Lakshay has built and how they think.
3. People who might pay for AI automation work. Lowest priority.

## Product Purpose

unlux.dev is Lakshay Choudhary's personal site and the single source of truth about their work. Within one screen a visitor should know what Lakshay builds, how well, and how to reach them. Success is a recruiter or an agent correctly summarising Lakshay's strongest work and finding the email without hunting.

## Positioning

Lakshay builds AI products end to end and measures whether they work. Most of that work is in private company repositories, so the site carries proof a public GitHub profile can't: production numbers from systems that are live, and a contribution record that is 93% private.

## Operating Context

- Recruiters compare many candidates side by side and skim. Agents parse HTML, `/llms.txt` and markdown versions of pages.
- The same data file generates the pages, both CV PDFs (`/resume.pdf`, `/devops.pdf`), `/llms.txt`, markdown per page and JSON-LD.
- Lakshay is employed full-time at Skillion and does not want the site to signal that they're looking.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4, TypeScript. Deployed as an existing site with live URLs.
- Must survive at their URLs: `/agents` and its privacy policy (an OAuth app points there), `/resume.pdf`, `/devops.pdf`, `/rss`, `/sitemap.xml`, `/robots.txt`, OG images, blog post URLs, `/gotcha`.
- Being removed: `/private` contacts and albums, Prisma and Postgres, Clerk, Notion-backed `/todo` and `/currently-reading`, the Spotify part of the Lanyard widget.
- Personal feeds that update themselves: Discord status via Lanyard and the GitHub contribution graph. No music feed.
- Motion is small and earned: feedback, page changes and one authored theme switch (DESIGN.md, Motion). The site still has to work as a static page first.

## Brand Commitments

- No job-seeking signal anywhere: no "open to work", no availability line, no hire-me page, including in `llms.txt` and markdown versions.
- AI systems and backend work lead. Company websites never headline, are described by what they do, and are never named or linked by URL.
- Clients get at most one line near the email ("I also take on small AI automation projects"), never framed around clinics.
- References Lakshay likes: chanhdai.com and ui.shadcn.com (craft bar, not a look to copy). vibrant.design was named as a reference to study.

## Evidence on Hand

- Project data in `lib/projects.ts`; experience on the current homepage; three blog posts in `app/blog/posts/`.
- Reconexa: live with two physiotherapy clinics (`lib/projects.ts`); 10,000+ invoices and A$1.29M in payments processed at one clinic since February 2026; 98.3% of remittance invoices matched Cliniko with no staff correction; 99.6% of payments recorded and confirmed; 3,000+ tests. Lakshay approved publishing all of these.
- AI research pipeline: 3,200+ firms researched. RFP system: 114 RFPs reviewed, 7 proposals sent. retro-fast: used every sprint.
- GitHub: 9,482 contributions in the last year, at least one every day, about 93% private (GitHub GraphQL API, 2026-12-12).
- Do not invent testimonials, employers, metrics or client names.

## Product Principles

- Proof before claims: every claim on the page sits next to the number or artifact that backs it.
- One source of truth, many readers: people and agents get the same facts.
- Quiet about intent, loud about work.
- Contact is never more than one glance away.
