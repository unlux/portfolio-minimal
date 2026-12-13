import Link from "next/link";
import { profile } from "@/lib/profile";
import { alternates, socialCard } from "@/lib/metadata";

const title = "unlux agents privacy policy";
const description =
  "How unlux agents handles the Gmail data it reads.";

export const metadata = {
  title,
  description,
  alternates: alternates("/agents/privacy"),
  ...socialCard(title, description, "/agents/privacy"),
  robots: { index: false },
};

export default function AgentsPrivacyPage() {
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>unlux agents privacy policy</h1>
        <p className="meta">Last updated 10 December 2026</p>
      </div>
      <div className="st-doc">

      <p>
        <Link href="/agents">
          unlux agents
        </Link>{" "}
        is a private tool run by Lakshay Choudhary for personal use. It is not
        offered to anyone else, and only the owner&apos;s own Google accounts can sign in.
      </p>

      <h2>What it reads</h2>
      <p>
        It asks Google for one permission,{" "}
        <code>https://www.googleapis.com/auth/gmail.readonly</code>, which lets
        it read messages and their attachments. It can&apos;t send, delete or
        change mail. It reads only mail from a list of senders the account owner
        chose, and skips everything else.
      </p>

      <h2>How the data is used</h2>
      <p>
        Mail is fetched when the account owner&apos;s own agents ask for it, to
        answer the owner&apos;s questions. The text can be passed to the AI
        model provider that runs that agent. It is not sold, not used for
        advertising, and not shared with anyone else.
      </p>
      <p>
        The tool keeps no copy of the mailbox. It keeps a local log of which
        messages were read and when, without their content. Attachments it
        downloads go to a temporary folder that is deleted after use. Sign-in
        tokens are stored encrypted on the owner&apos;s own machines.
      </p>
      <p>
        unlux agents&apos; use and transfer of information received from Google
        APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
         
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2>Removing access</h2>
      <p>
        Access can be removed at any time from the Google account&apos;s{" "}
        <a
          href="https://myaccount.google.com/connections"
         
        >
          third-party connections
        </a>{" "}
        page. After that the tool can read nothing.
      </p>

      <h2>Contact</h2>
      <p>
        Questions go to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      </div>
    </main>
  );
}
