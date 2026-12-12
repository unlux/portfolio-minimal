# unlux.dev

Lakshay Choudhary's personal site: a statement of work for recruiters, their
screening agents, and other developers. Next.js 16, React 19, Tailwind v4,
deployed on Vercel.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Where things live

- `lib/profile.ts`, `lib/projects.ts`, `lib/cv.ts`: every fact on the site.
  The homepage, `/projects`, `/llms.txt`, `/index.md`, the JSON-LD and both
  CVs (`/resume.pdf`, `/devops.pdf`) are generated from them.
- `app/statement.css`: the page system. `DESIGN.md` explains it.
- `app/blog/posts/*.mdx`: blog posts (`title`, `publishedAt`, `summary`,
  optional `image`).
- `docs/redesign.md`: why the site looks and reads the way it does.

## Environment

See `env.example`. Everything is optional: without
`NEXT_PUBLIC_DISCORD_USER_ID` the footer skips the Discord status, and
without the PostHog keys analytics stay off.

## Fonts

BDO Grotesk by Lokal Container, under the SIL Open Font License 1.1
(`app/fonts/BDO-Grotesk-OFL.txt`).
