import Link from "next/link";
import { getBlogPosts } from "@/app/blog/utils";
import { longDate } from "@/lib/dates";
import { alternates, socialCard } from "@/lib/metadata";

const title = "Writing";
const description =
  "Notes on backend systems, tooling, and personal experiments.";

export const metadata = {
  title,
  description,
  alternates: alternates("/blog"),
  ...socialCard(title, description, "/blog"),
};

export default function Page() {
  const posts = getBlogPosts();
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>Writing</h1>
        <p className="lede">Notes on backend systems, tooling, and personal experiments.</p>
      </div>
      <section className="st-section" aria-labelledby="posts-h">
        <div className="st-heads">
          <h2 id="posts-h">All posts</h2>
        </div>
        <ul className="st-index">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link className="name quiet" href={`/blog/${post.slug}`}>
                {post.metadata.title}
              </Link>
              <span className="when">
                <time dateTime={post.metadata.publishedAt}>{longDate(post.metadata.publishedAt)}</time>, {post.readingTime}
              </span>
              <span className="notes">{post.metadata.summary}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
