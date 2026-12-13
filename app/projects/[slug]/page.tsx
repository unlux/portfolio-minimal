import Link from "next/link"
import { notFound } from "next/navigation"

import { getProject, projectsWithDetail } from "@/lib/projects"
import { baseUrl } from "@/app/sitemap"
import { alternates } from "@/lib/metadata";
import { ProjectTitle } from "@/components/project-title"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projectsWithDetail().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata(props: ProjectPageProps) {
  const { slug } = await props.params
  const project = getProject(slug)
  if (!project?.detail) return

  const title = project.name
  const description = project.detail.summary[0]
  const ogImage = `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    alternates: alternates(`/projects/${slug}`),
    openGraph: {
      title,
      description,
      url: `${baseUrl}/projects/${slug}`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function ProjectPage(props: ProjectPageProps) {
  const { slug } = await props.params
  const project = getProject(slug)
  if (!project?.detail) notFound()

  const { name, tagline, segment, period, detail, ledger } = project
  const links = [
    !project.website && project.liveUrl ? { label: "Live", href: project.liveUrl } : null,
    project.repoUrl ? { label: "Source on GitHub", href: project.repoUrl } : null,
  ].filter((link): link is { label: string; href: string } => link !== null)

  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <p className="crumb">
          <Link href="/projects">Projects</Link>
        </p>
        <h1>
          <ProjectTitle slug={slug}>{name}</ProjectTitle>
        </h1>
        <p className="lede">{tagline}</p>
      </div>

      {ledger && (
        <section className="st-section" aria-label="Results">
          <div className="st-heads ledger">
            <h2>Results</h2>
          </div>
          <div className="st-item lead">
            <div>
              <p className="what">{ledger.line}</p>
            </div>
            <div className="st-figs">
              {ledger.figures.map((figure) => (
                <div className="st-fig" key={figure.value}>
                  <b>{figure.value}</b>
                  <span>{figure.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="st-section" aria-labelledby="about-h">
        <div className="st-heads">
          <h2 id="about-h">About</h2>
        </div>
        <dl className="st-facts">
          {detail.status && (
            <>
              <dt>Status</dt>
              <dd>{detail.status}</dd>
            </>
          )}
          <dt>Role</dt>
          <dd>{detail.role}</dd>
          <dt>Area</dt>
          <dd>{segment}</dd>
          <dt>Period</dt>
          <dd>{period}</dd>
        </dl>
        <div className="st-doc">
          {detail.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
          {links.length > 0 && (
            <p>
              {links.map((link, i) => (
                <span key={link.href}>
                  {i > 0 && ", "}
                  <a href={link.href}>{link.label}</a>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <section className="st-section" aria-labelledby="features-h">
        <div className="st-heads">
          <h2 id="features-h">What it does</h2>
        </div>
        <ul className="st-rows st-features">
          {detail.features.map((feature) => (
            <li key={feature.title}>
              <strong>{feature.title}.</strong>{" "}
              <span className="sub">{feature.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="st-section" aria-labelledby="stack-h">
        <div className="st-heads">
          <h2 id="stack-h">Stack</h2>
        </div>
        <dl className="st-facts">
          {detail.stack.map((row) => (
            <div key={row.label} className="contents">
              <dt>{row.label}</dt>
              <dd>{row.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="st-more">
        <Link href="/projects">All projects</Link>
      </p>
    </main>
  )
}
