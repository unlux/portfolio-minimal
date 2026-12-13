import Link from "next/link";
import type { Figure, LedgerEntry, Project } from "@/lib/projects";

function Figures({ figures }: { figures: Figure[] }) {
  return (
    <div className="st-figs">
      {figures.map((figure) => (
        <div className="st-fig" key={figure.value}>
          <b>{figure.value}</b>
          <span>{figure.label}</span>
        </div>
      ))}
    </div>
  );
}

/** One project as a statement line item: the claim on the left, its proof on the right. */
export function LedgerItem({
  project,
  lead = false,
}: {
  project: Project & { ledger: LedgerEntry };
  lead?: boolean;
}) {
  const { ledger } = project;
  const href = project.detail ? `/projects/${project.slug}` : "/projects";
  const className = ["st-item", lead && "lead", !ledger.stack && "compact"].filter(Boolean).join(" ");
  return (
    <article className={className}>
      <div>
        <h3>
          <Link className="quiet" href={href}>
            {project.name}
          </Link>
        </h3>
        <p className="what">{ledger.line}</p>
        {ledger.stack && <p className="stack">{ledger.stack}</p>}
      </div>
      <Figures figures={ledger.figures} />
    </article>
  );
}

export function LedgerTotal({
  title,
  body,
  figure,
  children,
}: {
  title: string;
  body: string;
  figure: Figure;
  children?: React.ReactNode;
}) {
  return (
    <div className="st-total">
      <div>
        <h3>{title}</h3>
        <p>{body}</p>
        {children}
      </div>
      <Figures figures={[figure]} />
    </div>
  );
}
