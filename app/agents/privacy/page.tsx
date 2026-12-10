import Link from "next/link";

export const metadata = {
  title: "unlux agents privacy policy",
  description: "How unlux agents handles the Gmail data it reads.",
  alternates: {
    canonical: "/agents/privacy",
  },
  robots: { index: false },
};

export default function AgentsPrivacyPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        unlux agents privacy policy
      </h1>
      <p className="mb-4 text-sm text-neutral-500">Last updated 10 December 2026</p>

      <p className="mb-4">
        <Link href="/agents" className="underline underline-offset-4">
          unlux agents
        </Link>{" "}
        is a private tool run by Lakshay Choudhary for personal use. It is not
        offered to anyone else, and only the owneroffered to anyone else, and only his own Google accounts can sign in.apos;s own Google accounts can sign in.
      </p>

      <h2 className="mt-8 mb-4 text-xl font-semibold tracking-tighter">What it reads</h2>
      <p className="mb-4">
        It asks Google for one permission,{" "}
        <code>https://www.googleapis.com/auth/gmail.readonly</code>, which lets
        it read messages and their attachments. It can&apos;t send, delete or
        change mail. It reads only mail from a list of senders the account owner
        chose, and skips everything else.
      </p>

      <h2 className="mt-8 mb-4 text-xl font-semibold tracking-tighter">How the data is used</h2>
      <p className="mb-4">
        Mail is fetched when the account owner&apos;s own agents ask for it, to
        answer the owner&apos;s questions. The text can be passed to the AI
        model provider that runs that agent. It is not sold, not used for
        advertising, and not shared with anyone else.
      </p>
      <p className="mb-4">
        The tool keeps no copy of the mailbox. It keeps a local log of which
        messages were read and when, without their content. Attachments it
        downloads go to a temporary folder that is deleted after use. Sign-in
        tokens are stored encrypted on the owner&apos;s own machines.
      </p>
      <p className="mb-4">
        unlux agents&apos; use and transfer of information received from Google
        APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          className="underline underline-offset-4"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2 className="mt-8 mb-4 text-xl font-semibold tracking-tighter">Removing access</h2>
      <p className="mb-4">
        Access can be removed at any time from the Google account&apos;s{" "}
        <a
          href="https://myaccount.google.com/connections"
          className="underline underline-offset-4"
        >
          third-party connections
        </a>{" "}
        page. After that the tool can read nothing.
      </p>

      <h2 className="mt-8 mb-4 text-xl font-semibold tracking-tighter">Contact</h2>
      <p className="mb-4">
        Questions go to <a href="mailto:hi@unlux.dev" className="underline underline-offset-4">hi@unlux.dev</a>.
      </p>
    </section>
  );
}
