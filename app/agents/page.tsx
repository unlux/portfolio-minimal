import Link from "next/link";

export const metadata = {
  title: "unlux agents",
  description: "A private tool that lets my own AI agents read my own email, read-only.",
  alternates: {
    canonical: "/agents",
  },
  robots: { index: false },
};

export default function AgentsPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">unlux agents</h1>
      <p className="mb-4">
        unlux agents is a private tool I built for myself. It lets the AI coding
        agents I run on my own machines read my email, so they can answer
        questions like &quot;what did this client ask for last week&quot;.
      </p>
      <p className="mb-4">
        It signs in to Gmail with read-only access. It can&apos;t send, delete,
        label or change anything. It only returns mail from senders I have put
        on a list, and it only works for my own accounts. Nobody else can sign
        up for it or use it.
      </p>
      <p className="mb-4">
        How it handles data is in the{" "}
        <Link href="/agents/privacy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
    </section>
  );
}
