import { DiscordStatus } from "@/components/discord-status";
import { profile } from "@/lib/profile";

export function SiteFooter() {
  const { links, cvs, email } = profile;
  return (
    <footer className="st-foot st-ink">
      <p className="ask">{profile.closing}</p>
      <a className="mail" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="links quiet">
        {[links.github, links.linkedin, links.x].map((link) => (
          <a key={link.href} href={link.href} rel="me noopener">
            {link.label}
          </a>
        ))}
        <a href={cvs.main.href}>{cvs.main.label}</a>
        <a href={cvs.devops.href}>{cvs.devops.label}</a>
        <DiscordStatus />
      </div>
      <p className="notice">
        Visits are recorded anonymously with PostHog to see how the site is used. Nothing you type is
        captured.
      </p>
      <p className="agents quiet">
        Reading this with an agent? The same content is at <a href="/index.md">/index.md</a> and{" "}
        <a href="/llms.txt">/llms.txt</a>.
      </p>
    </footer>
  );
}
