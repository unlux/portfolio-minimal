import Link from "next/link";
import type { Figure, LedgerEntry, Project } from "@/lib/projects";
import { ProjectTitle } from "@/components/project-title";

/** Footnote number for a figure with a source, from the page's notes list */
export type NoteOf = (figure: Figure) => number | undefined;

function Figures({ figures, noteOf }: { figures: Figure[]; noteOf?: NoteOf }) {
  return (
    <div className="st-figs">
      {figures.map((figure) => {
        const n = noteOf?.(figure);
        return (
          <div className="st-fig" key={figure.value}>
            <b>{figure.value}</b>
            <span>
              {figure.label}
              {n && (
                <sup>
                  <a href={`#note-${n}`} aria-label={`Source ${n}`}>
                    {n}
                  </a>
                </sup>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Where each figure comes from, read like the notes under a statement */
export function LedgerNotes({ figures }: { figures: Figure[] }) {
  return (
    <ol className="st-notes" aria-label="Where the figures come from">
      {figures.map((figure, i) => (
        <li key={figure.value} id={`note-${i + 1}`}>
          <b>{figure.value}</b> {figure.source}
        </li>
      ))}
    </ol>
  );
}

/** One project as a statement line item: the claim on the left, its proof on the right. */
export function LedgerItem({
  project,
  lead = false,
  noteOf,
}: {
  project: Project & { ledger: LedgerEntry };
  lead?: boolean;
  noteOf?: NoteOf;
}) {
  const { ledger } = project;
  const href = project.detail ? `/projects/${project.slug}` : "/projects";
  const className = ["st-item", lead && "lead", !ledger.stack && "compact"].filter(Boolean).join(" ");
  return (
    <article className={className}>
      <div>
        <h3>
          <Link className="quiet" href={href}>
            {project.detail ? <ProjectTitle slug={project.slug}>{project.name}</ProjectTitle> : project.name}
          </Link>
        </h3>
        <p className="what">{ledger.line}</p>
        {ledger.stack && <p className="stack">{ledger.stack}</p>}
      </div>
      <Figures figures={ledger.figures} noteOf={noteOf} />
    </article>
  );
}

export function LedgerTotal({
  title,
  body,
  figure,
  noteOf,
  children,
}: {
  title: string;
  body: string;
  figure: Figure;
  noteOf?: NoteOf;
  children?: React.ReactNode;
}) {
  return (
    <div className="st-total">
      <div>
        <h3>{title}</h3>
        <p>{body}</p>
        {children}
      </div>
      <Figures figures={[figure]} noteOf={noteOf} />
    </div>
  );
}
