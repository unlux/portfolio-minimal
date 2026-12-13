import { notFound } from "next/navigation";
import Link from "next/link";
import { CustomMDX } from "@/components/mdx";
import { getBlogPosts } from "@/app/blog/utils";
import { longDate } from "@/lib/dates";
import { profile } from "@/lib/profile";
import { baseUrl } from "@/app/sitemap";
import { alternates } from "@/lib/metadata";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata(props: BlogPageProps) {
  const params = await props.params;
  const post = getBlogPosts().find((post) => post.slug === params.slug);
  if (!post) {
    return;
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${baseUrl}${image}`
    : `${baseUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: alternates(`/blog/${post.slug}`),
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog(props: BlogPageProps) {
  const params = await props.params;
  const post = getBlogPosts().find((post) => post.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="st-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${baseUrl}${post.metadata.image}`
              : `${baseUrl}/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${baseUrl}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: profile.name,
            },
          }),
        }}
      />
      <div className="st-pagehead">
        <p className="crumb">
          <Link href="/blog">Writing</Link>
        </p>
        <h1>{post.metadata.title}</h1>
        <p className="meta">
          <time dateTime={post.metadata.publishedAt}>{longDate(post.metadata.publishedAt)}</time>, {post.readingTime}
        </p>
      </div>
      <article className="st-doc">
        <CustomMDX source={post.content} />
      </article>
    </main>
  );
}
