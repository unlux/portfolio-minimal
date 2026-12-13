import Link from "next/link"
import { projectGroups, projectsInIndexOrder, smallerProjects } from "@/lib/projects"
import { alternates, socialCard } from "@/lib/metadata"
import { ProjectTitle } from "@/components/project-title"

const title = "Projects"
const description =
  "Everything Lakshay Choudhary has built: AI products at Skillion, client and freelance work, and personal projects."

export const metadata = {
  title,
  description,
  alternates: alternates("/projects"),
  ...socialCard(title, description, "/projects"),
}

export default function Page() {
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>Projects</h1>
        <p className="lede">
          Everything I&apos;ve built: product work at Skillion, client and freelance jobs, and my own projects. The
          bigger ones have a full write-up.
        </p>
      </div>

      {projectGroups.map((group) => (
        <section className="st-section" key={group} aria-labelledby={`group-${group}`}>
          <div className="st-heads">
            <h2 id={`group-${group}`}>{group}</h2>
          </div>
          <ul className="st-index">
            {projectsInIndexOrder(group).map((project) => (
              <li key={project.slug}>
                <span>
                  {project.detail ? (
                    <Link className="name quiet" href={`/projects/${project.slug}`}>
                      <ProjectTitle slug={project.slug}>{project.name}</ProjectTitle>
                    </Link>
                  ) : (
                    <span className="name">{project.name}</span>
                  )}{" "}
                  <span className="tagline">{project.tagline}</span>
                </span>
                <span className="when">{/\d/.test(project.period) ? project.period : ""}</span>
                <span className="notes">
                  {project.detail ? project.tags.join(", ") : `${project.highlights.join(". ")}. ${project.tags.join(", ")}`}
                  {!project.website && project.liveUrl && (
                    <>
                      {" "}
                      <a href={project.liveUrl}>Live</a>
                    </>
                  )}
                  {project.repoUrl && (
                    <>
                      {" "}
                      <a href={project.repoUrl}>Source</a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="st-section" aria-labelledby="smaller">
        <div className="st-heads">
          <h2 id="smaller">Smaller projects</h2>
        </div>
        <p className="st-note">
          {smallerProjects.join(", ")}.
        </p>
      </section>
    </main>
  )
}
