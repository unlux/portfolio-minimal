# CLAUDE.md

unlux.dev is Lakshay's recruiter-first personal site. Read `docs/redesign.md`
before changing structure, copy or design; `PRODUCT.md` holds the product
facts and `DESIGN.md` the visual system. For design work use the
project-local impeccable skill (`.claude/skills/impeccable`); its surface
brief for the homepage is `.impeccable/surfaces/app-page-tsx.md`.

CI (`.github/workflows/ci.yml`) runs typecheck, lint and build. `AGENTS.md`
is written by `next dev`; commit it as is.

## One source of truth

Every fact lives in `lib/profile.ts` (who, contact, experience, education,
GitHub figures), `lib/projects.ts` (projects, and the homepage ledger via
each project's `ledger` field) or `lib/cv.ts` (CV prose only). Pages,
`/llms.txt`, `/index.md`, JSON-LD and the two CV PDFs are generated from
them, so a fact changes in one place. Never hand-edit a generated view.

- CVs render at build time with `@react-pdf/renderer`
  (`components/cv/cv-document.tsx`). They must stay one Letter page each:
  after editing `lib/cv.ts`, check page count with `pdfinfo` on the built
  `.next/server/app/resume.pdf.body` and `devops.pdf.body`.
- The GitHub strip reads GitHub's public contribution calendar daily
  (`lib/github.ts`). `github.privateShare` and `github.lastVerified` in
  `lib/profile.ts` are hand-checked, dated figures; update them together.
- Ledger figures carry an "as of" date (`figuresAsOf`); bump it when you
  change a figure.

## Content rules

- No job-seeking signal anywhere: no "open to work", availability line or
  hire-me page, including `llms.txt` and the CVs. Lakshay is employed and
  this protects that.
- AI systems and backend work lead. Company websites are marked
  `website: true`, listed last, described by what they do, and never named
  or linked by URL in site copy. The reason: website-building should not
  read as the headline of Lakshay's engineering.
- At most one line about client work, never framed around clinics.
- The site and the CVs share one email, `profile.email`
  (`contact@unlux.dev`). The CVs also print `profile.cvPhone`; the site
  never shows a phone number.

## Design rules

- Pages are built from the statement classes in `app/statement.css`
  (`st-page`, `st-pagehead`, `st-section`, `st-heads`, `st-item`,
  `st-figs`, `st-total`, `st-rows`, `st-index`, `st-doc`). Extend those
  before reaching for Tailwind utilities.
- Ballpoint blue marks only what you can act on. One loud figure per
  page. The 2px rule opens only the ledger; other sections take 1px.
- Light is the default; dark follows the system through next-themes
  (`attribute="class"`). The theme toggle in the header stays a single
  sun/moon button.
- Code blocks stay dark in both themes (sugar-high palette in
  `app/global.css`).
- Motion follows DESIGN.md's Motion section: CSS and View Transitions
  only, no animation library, nothing on scroll or in a loop, figures never
  animate, and every effect has a reduced-motion path.

## Privacy and security

- PostHog records visits (inputs masked, no console logs, surveys off, set
  in `instrumentation-client.ts`). The footer says so; keep that line while
  recording is on.
- Security headers and the CSP live in `next.config.ts` (production builds
  only). A new outside host (script, API, image) has to be added to the CSP
  or the browser blocks it.
- `public/.well-known/security.txt` expires on 2027-12-13; renew the date
  before then.
- Every page's metadata goes through `lib/metadata.ts` (`alternates()` and
  `socialCard()`), so it keeps its own share card and the RSS and Markdown
  links.

## Routes that must keep working

`/agents` and `/agents/privacy` (an OAuth app points there),
`/resume.pdf`, `/devops.pdf`, `/rss`, `/sitemap.xml`, `/robots.txt`, `/og`,
blog post URLs, and `/gotcha` (a joke page for bots; leave its content).
Removed pages redirect home from `next.config.ts`.

Vercel may still run `npm run build:deploy`; it stays an alias for
`next build`.
