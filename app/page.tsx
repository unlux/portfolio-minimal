import Link from "next/link";
import { getBlogPosts } from "@/app/blog/utils";
import { baseUrl } from "@/app/sitemap";
import { ContributionStrip } from "@/components/home/contribution-strip";
import { LedgerItem, LedgerNotes, LedgerTotal } from "@/components/home/ledger";
import { getContributions } from "@/lib/github";
import { education, experience, figuresAsOf, formatPeriod, github, profile } from "@/lib/profile";
import { ledgerProjects, type Figure } from "@/lib/projects";
import { longDate, monthYear } from "@/lib/dates";
import { personJsonLd } from "@/lib/structured-data";

export const revalidate = 86400;

export default async function Page() {
  const [lead, ...rest] = ledgerProjects();
  const contributions = await getContributions();
  const posts = getBlogPosts().slice(0, 3);
  const privatePercent = Math.round(github.privateShare * 100);

  const githubFigure: Figure = {
    value: (contributions?.total ?? github.lastVerified.total).toLocaleString("en-US"),
    label: `contributions, ${privatePercent}% private`,
    source: `GitHub's public contribution calendar, read daily. The private share is checked by hand, last on ${longDate(github.privateShareAsOf)}.`,
  };
  // Footnotes run down the figure column in reading order
  const noted = [...[lead, ...rest].flatMap((p) => p.ledger.figures), githubFigure].filter((f) => f.source);
  const noteOf = (figure: Figure) => {
    const i = noted.indexOf(figure);
    return i < 0 ? undefined : i + 1;
  };

  return (
    <main className="st-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(baseUrl)) }}
      />

      <div className="st-intro">
        <h1>{profile.name}</h1>
        <p className="thesis">{profile.thesis}</p>
        <p className="detail">{profile.role}</p>
        <div className="st-actions">
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="quiet" href={profile.cvs.main.href}>
            {profile.cvs.main.label}
          </a>
        </div>
      </div>

      <section className="st-section" id="work" aria-labelledby="work-h">
        <div className="st-heads ledger">
          <h2 id="work-h">Selected work</h2>
          <span>Figures as of {figuresAsOf.label}</span>
        </div>

        <LedgerItem project={lead} lead noteOf={noteOf} />
        {rest.map((project) => (
          <LedgerItem key={project.slug} project={project} noteOf={noteOf} />
        ))}

        <LedgerTotal
          title="GitHub, last 12 months"
          body={
            (contributions?.everyDay ?? github.lastVerified.everyDay)
              ? "At least one contribution every day, almost all of them in private repositories."
              : "Most of it is in private repositories."
          }
          figure={githubFigure}
          noteOf={noteOf}
        >
          {contributions && (
            <ContributionStrip
              data={contributions}
              label={`GitHub contributions per day over the last 12 months, ${contributions.total.toLocaleString("en-US")} in total`}
            />
          )}
        </LedgerTotal>

        <LedgerNotes figures={noted} />

        <p className="st-more">
          <Link href="/projects">All projects</Link>
        </p>
      </section>

      <section className="st-section" aria-labelledby="exp-h">
        <div className="st-heads">
          <h2 id="exp-h">Experience</h2>
        </div>
        <ul className="st-rows">
          {experience.map((role) => (
            <li key={role.company}>
              <span>
                {role.company}{" "}
                <span className="sub">
                  {role.title}
                  {role.note ? `, ${role.note}` : ""}
                </span>
              </span>
              <span className="when">{formatPeriod(role.start, role.end)}</span>
            </li>
          ))}
          <li>
            <span>
              {education.school}{" "}
              <span className="sub">
                {education.degree}
                {education.note ? `, ${education.note}` : ""}
              </span>
            </span>
            <span className="when">
              {education.start.slice(0, 4)} to {education.end.slice(0, 4)}
            </span>
          </li>
        </ul>
      </section>

      <section className="st-section" id="writing" aria-labelledby="writing-h">
        <div className="st-heads">
          <h2 id="writing-h">Writing</h2>
        </div>
        <ul className="st-rows quiet">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.metadata.title}</Link>
              <time className="when" dateTime={post.metadata.publishedAt}>
                {monthYear(post.metadata.publishedAt)}
              </time>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
