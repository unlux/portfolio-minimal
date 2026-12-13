import Link from "next/link";
import { alternates, socialCard } from "@/lib/metadata";

const title = "unlux agents";
const description =
  "A private tool that lets my own AI agents read my own email, read-only.";

export const metadata = {
  title,
  description,
  alternates: alternates("/agents"),
  ...socialCard(title, description, "/agents"),
  robots: { index: false },
};

export default function AgentsPage() {
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>unlux agents</h1>
      </div>
      <div className="st-doc">
      <p>
        unlux agents is a private tool I built for myself. It lets the AI coding
        agents I run on my own machines read my email, so they can answer
        questions like &quot;what did this client ask for last week&quot;.
      </p>
      <p>
        It signs in to Gmail with read-only access. It can&apos;t send, delete,
        label or change anything. It only returns mail from senders I have put
        on a list, and it only works for my own accounts. Nobody else can sign
        up for it or use it.
      </p>
      <p>
        How it handles data is in the{" "}
        <Link href="/agents/privacy">
          privacy policy
        </Link>
        .
      </p>
      </div>
    </main>
  );
}
