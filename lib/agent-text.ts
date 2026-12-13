// Plain-text views of the site for agents: /llms.txt and /index.md. Both are
// built from the same data as the pages, so they can't drift.

import { getBlogPosts } from "@/app/blog/utils";
import type { Contributions } from "@/lib/github";
import { education, experience, figuresAsOf, formatPeriod, github, profile } from "@/lib/profile";
import { ledgerProjects, projects } from "@/lib/projects";

// "A$1.29M in payments processed…", but "used by the team every sprint"
const figureLine = (figures: { value: string; label: string }[]) =>
  figures
    .map((f) => (/^[A-Z]*\$?\d/.test(f.value) ? `${f.value} ${f.label}` : `${f.label} ${f.value.toLowerCase()}`))
    .join("; ");

const contactLines = (baseUrl: string) => [
  `- Email: ${profile.email}`,
  ...Object.values(profile.links).map((l) => `- ${l.label}: ${l.href}`),
  `- ${profile.cvs.main.label}: ${baseUrl}${profile.cvs.main.href}`,
  `- ${profile.cvs.devops.label}: ${baseUrl}${profile.cvs.devops.href}`,
];

export function homeMarkdown(baseUrl: string, contributions: Contributions | null) {
  const work = ledgerProjects().map((p) => {
    const url = p.detail ? `${baseUrl}/projects/${p.slug}` : `${baseUrl}/projects`;
    const lines = [`### [${p.name}](${url})`, "", p.ledger.line, "", `- ${figureLine(p.ledger.figures)}`];
    for (const f of p.ledger.figures) if (f.source) lines.push(`- Source for ${f.value}: ${f.source}`);
    if (p.ledger.stack) lines.push(`- Stack: ${p.ledger.stack}`);
    return lines.join("\n");
  });

  const total = contributions?.total ?? github.lastVerified.total;
  const everyDay = contributions?.everyDay ?? github.lastVerified.everyDay;
  const githubLine = `GitHub, last 12 months: ${total.toLocaleString("en-US")} contributions, ${Math.round(
    github.privateShare * 100
  )}% in private repositories${everyDay ? ", at least one every day" : ""}.`;

  const roles = experience.map(
    (r) => `- ${r.company}, ${r.title}${r.note ? ` (${r.note.replace("‑", "-")})` : ""}: ${formatPeriod(r.start, r.end)}`
  );

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${baseUrl}/blog/${post.slug}) (${post.metadata.publishedAt})`
  );

  return [
    `# ${profile.name}`,
    "",
    profile.thesis,
    "",
    profile.role,
    "",
    `Email: ${profile.email}`,
    "",
    `## Selected work`,
    "",
    `Figures as of ${figuresAsOf.label}.`,
    "",
    work.join("\n\n"),
    "",
    githubLine,
    "",
    `All projects: ${baseUrl}/projects`,
    "",
    "## Experience",
    "",
    ...roles,
    `- ${education.school}, ${education.degree}${education.note ? `, ${education.note}` : ""}: ${education.start.slice(0, 4)} to ${education.end.slice(0, 4)}`,
    "",
    "## Writing",
    "",
    ...posts,
    "",
    "## Contact",
    "",
    ...contactLines(baseUrl),
    "",
  ].join("\n");
}

export function llmsTxt(baseUrl: string) {
  const current = experience.find((r) => !r.end);
  const others = projects.filter((p) => p.detail && !p.ledger);
  return [
    `# ${profile.name} (${profile.handle})`,
    "",
    `> ${profile.description} ${profile.role}`,
    "",
    current
      ? `${current.title} at ${current.company} (${current.type.toLowerCase()}, ${formatPeriod(current.start)}).`
      : "",
    "",
    "## Pages",
    "",
    `- [Home](${baseUrl}/): who Lakshay is, selected work with measured results, experience, writing. Markdown version: ${baseUrl}/index.md`,
    `- [Projects](${baseUrl}/projects): every project, grouped, with detail pages for the bigger ones`,
    `- [Writing](${baseUrl}/blog): posts on backend systems, tooling, and personal experiments`,
    "",
    "## Selected work",
    "",
    ...ledgerProjects().map((p) => {
      const url = p.detail ? `${baseUrl}/projects/${p.slug}` : `${baseUrl}/projects`;
      return `- [${p.name}](${url}): ${p.ledger.line} ${figureLine(p.ledger.figures)}.`;
    }),
    "",
    "## Other projects with detail pages",
    "",
    ...others.map((p) => `- [${p.name}](${baseUrl}/projects/${p.slug}): ${p.tagline}`),
    "",
    "## CVs",
    "",
    `- [${profile.cvs.main.label}](${baseUrl}${profile.cvs.main.href})`,
    `- [${profile.cvs.devops.label}](${baseUrl}${profile.cvs.devops.href})`,
    "",
    "## Feeds",
    "",
    `- [RSS](${baseUrl}/rss)`,
    `- [Sitemap](${baseUrl}/sitemap.xml)`,
    "",
    "## Contact",
    "",
    ...contactLines(baseUrl),
    "",
  ].join("\n");
}
