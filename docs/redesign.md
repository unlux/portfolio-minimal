# Site redesign brief

Status: agreed direction, not started. Written 2026-12-12.

This is a rethink of what unlux.dev is for, not a reskin. Read this before
changing the site's structure, copy or design.

## Why

Almost everything about the current site bothers Lux: the look, the content,
the code, and the sense that it isn't theirs. It reads like a polished
template with a CV poured in. Five components come from Chanh Dai's registry,
and most of the backend exists for pages nobody uses.

## Who it's for

In order:

1. Recruiters, and the AI agents that screen candidates for them
2. Other developers
3. People who might pay for AI automation work

A recruiter skimming for 30 seconds, or an agent parsing the page, should
come away knowing what Lux builds, how well, and how to reach them.

## The core idea

The site is the single source of truth about Lux, and people and machines can
read it equally well.

Today every fact lives in three places: `app/page.tsx`, `cv/*.tex`, and the
PDFs in `public/`. Marking AZ-104 as expired meant editing all of them by
hand. In the rebuild, one typed data file holds experience, projects, skills,
education and contact details, and everything else is generated from it:

- the homepage, `/projects` and project detail pages
- `resume.pdf` and `devops.pdf`, built from the same data at build time so
  they can't drift from the site
- `/llms.txt`, generated instead of hand-written
- a markdown version of every page, for agents that don't want HTML
- JSON-LD (`Person`, `WebSite`, projects) on every page

`lib/projects.ts` already does this for projects. The rebuild extends it to
everything.

## Content rules

**No job-seeking signal, anywhere.** No "open to work", no availability line,
no "hire me" page. That includes `llms.txt` and the markdown versions, which
the current employer can read just as easily. The site shows clear work and a
contact email that's easy to find on every page and in every format. That's
enough for a recruiter.

**AI systems and backend work lead. Websites don't.** Lux doesn't want
website-building to read as the headline of their engineering. Order projects
and experience bullets by how much engineering they show: Reconexa, the
research pipeline and CRM, the RFP system, retro-fast, George. Company
websites stay in the full project list, lower down, described by what they
do (for example "voice agent on ElevenLabs and Twilio"), never by URL. Never
name or link Skillion's websites in copy. When the rebuild lands, rewrite the
matching rule in `CLAUDE.md` so it carries this reason.

Today's site breaks this in three places, and the rebuild fixes all of them:

- the second featured project on the homepage is the Skillion AI Labs website
- places 2 to 4 on `/projects` are company websites and a CMS
- the Skillion experience bullet spells out `skillionailabs.com`

**Clients get one line, not a section.** At most something like "I also take
on small AI automation projects" near the email. Never frame it around
clinics, which overlaps with the employer's business. A services page would
send the same signal the first rule avoids. Whether to include even the one
line depends on what Lux's contract says about outside work.

**Company numbers stay.** Lux decided to keep all the Reconexa figures
(10,000+ invoices, A$1.29M processed, 98.3% match rate). They're the
strongest lines for recruiters.

## Personal section

Todo and reading came from Notion. Lux no longer uses Notion, so both pages
have been frozen for a long time. Anything personal on the site has to update
itself. Two feeds:

- **Discord status** through Lanyard (`components/LanyardRPC.tsx` already
  does this)
- **GitHub contribution graph.** The profile already counts private
  contributions: 9,477 in the last year, 8,839 of them private, checked
  through the GitHub GraphQL API on 2026-12-12. Without that setting the
  graph would show only 593.

No music feed. Lux listens on YouTube Music across phone and desktop, which
has no now-playing API, and doesn't want to run a scrobbler. Remove the
Spotify part of the Lanyard widget.

## What gets cut

- `/private` contacts and albums, with their API routes and dialogs. They
  haven't been useful.
- Prisma, Postgres, `prisma/`, `lib/prisma.ts`, `lib/private-auth.ts` and the
  `CONTACTS_PASSWORD` session code, once nothing else uses them
- Clerk (sign-in, sign-up, middleware, the nav button), unless something
  outside `/private` turns out to need it
- `/todo`, `/currently-reading`, `lib/notion.ts` and the Notion renderer
  components
- Spotify display in the Lanyard widget

## What must survive

- `/agents` and its privacy policy, at the same URLs. The read-only mail
  OAuth app points at them.
- `/resume.pdf` and `/devops.pdf` at the same URLs, since old links and
  applications point there
- `/rss`, `/sitemap.xml`, `/robots.txt`, OG images
- The blog and its post URLs, restyled to match the new design
- `/gotcha`, the joke page that insults bots after five seconds, as it is

## CV pipeline

The CVs are LaTeX today (`cv/`), built in Docker, and the PDFs are committed
by hand. In the rebuild they're React components rendered to PDF with
`@react-pdf/renderer`, reading the same data file as the site.

The test is which one agents and people can maintain more easily. A React PDF
component keeps everything in TypeScript in one repo, with no Docker, no
LaTeX toolchain and no escaping traps (`A$1.29M` breaks LaTeX unless you
escape the dollar sign). It doesn't need a headless browser either, which an
HTML-to-PDF route would. The PDFs are generated at build time and served at
the existing `/resume.pdf` and `/devops.pdf` URLs, so a data change updates
the site and both CVs in one commit. The text must stay selectable so ATS
parsers can read it.

`@react-pdf/renderer` 4.9.2 lists React 19 in its peer dependencies (checked
on npm, 2026-12-12). Nobody has rendered a CV with it in this repo yet.

Alternatives checked on 2026-12-12:

- **pdfcn** (shadcn-labs/pdfcn) is a shadcn-style registry of PDF
  components, installed with `npx shadcn add @pdfcn/...`. It renders through
  Takumi (`takumi-pdf` 0.22) or Forme (`@formepdf/react` 0.34). Both run as
  WASM with no browser and keep text selectable. It's four months old, both
  renderers are pre-1.0, and it has no resume block, only invoices, reports
  and forms. Rejected for now because the renderers may still change their
  APIs, and agents know react-pdf far better.
- **PDFx** (akii09/pdfx) is the same idea built on react-pdf, and pdfcn
  credits it. It has no resume block either. Its components are copied into
  the repo, so a few (text, table, theme) can be a starting point without
  adding a dependency.

Once the new PDFs match the old content, delete `cv/`.

## Design direction

References Lux likes: chanhdai.com and ui.shadcn.com. They share a style:
monochrome, thin rules and grid lines, dense like documentation, very little
decoration, quick to scan. That fits a recruiter-first site.

The risk is ending up with a better-made copy of Chanh Dai's site, which the
current one is already halfway to. Take the principles (dense, bordered,
typographic, quiet) and add one or two things that are Lux's own: a type
choice, a layout idea, or something built from their real work, such as a
live Reconexa stat.

Existing project rules still apply: the LCP rule for above-the-fold content,
`motion/react` only, and code blocks stay dark in both themes.

## Open questions

- **Theme toggle.** The circle-blur toggle and dark default were deliberate
  choices. Keep them unless the new design says otherwise.
- **Command palette, Lenis, sounds, TOC minimap.** Keep only what the new
  design uses.

## Decisions after the mockups (2026-12-12)

- Mockup A, "the proof column", is the direction. It's at
  `docs/mockups/a-proof-column.html`. `PRODUCT.md`, `DESIGN.md` and
  `.impeccable/surfaces/app-page-tsx.md` record it in impeccable's format.
- Light is the default theme; dark follows the system setting. This replaces
  the old dark default recorded in `CLAUDE.md`, which gets updated when the
  rebuild lands.
- Typeface: BDO Grotesk (Lokal Container, OFL), self-hosted at 400, 500 and
  600. Picked from fonts in recent roundups, compared in
  `docs/mockups/font-comparison-2026.png`. Libre Franklin was an interim pick
  (`docs/mockups/font-comparison.png`).
- Copy approved: the role line ("Full-stack engineer at Skillion. Mostly
  TypeScript and Next.js, with Python where it fits."), the footer line
  ("Questions about any of this work, or anything else:") and retro-fast's
  "used by the team".
- Still open: the dark palette, and whether the contribution strip stays at
  phone width.

## Next step

Build the data file, then the homepage from mockup A in the Next.js app.
