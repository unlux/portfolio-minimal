import { ViewTransition } from "react";

/**
 * A project's name, shared between the link you click and the project page's
 * heading, so the name moves into place on navigation (DESIGN.md, Motion).
 * Inline-block because a view transition can't capture a wrapped inline box.
 */
export function ProjectTitle({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={`project-${slug}`} share="project-title" default="none">
      <span className="st-vt-title">{children}</span>
    </ViewTransition>
  );
}
