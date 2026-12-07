import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Prose } from "@/components/Prose";
import { Button } from "@/components/Button";
import { ShareLinkButton } from "@/components/ShareLinkButton";
import { TextLink } from "@/components/TextLink";
import { TopicTags } from "@/components/TopicTags";
import { getPostBySlug, listPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return listPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return createMetadata({ title: "Post", path: `/blog/${slug}` });
  return createMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = listPosts();
  const currentIdx = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1
      ? allPosts[currentIdx + 1]
      : null;
  const others = allPosts.filter((p) => p.slug !== slug);

  return (
    <article className="pb-10 md:pb-8">
      <header className="container-site py-8 md:py-16">
        <p className="font-mono-meta text-xs uppercase tracking-[0.18em] text-accent">
          Article · {post.frontmatter.date} · {post.readingTime} min read
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl tracking-tight text-fg md:text-5xl">
          {post.frontmatter.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:mt-5 md:text-lg">
          {post.frontmatter.summary}
        </p>
        {post.frontmatter.tags.length > 0 ? (
          <TopicTags tags={post.frontmatter.tags} className="mt-5 md:mt-6" />
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ShareLinkButton title={post.frontmatter.title} />
          <TextLink href="/blog" className="hidden md:inline">
            All posts
          </TextLink>
        </div>
      </header>

      <section className="container-site section-divider py-8 md:py-16">
        <Prose fullWidth>{post.content}</Prose>
      </section>

      <section className="container-site section-divider py-8 md:py-16">
        <h2 className="font-display text-xl tracking-tight text-fg md:text-2xl">
          Continue the conversation
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Questions about the ideas here — or a project they sparked — are
          welcome.
        </p>
        <div className="mt-6">
          <Button href="/contact">Get in touch</Button>
        </div>
      </section>

      {prevPost || nextPost ? (
        <nav
          aria-label="Article navigation"
          className="container-site section-divider grid gap-6 py-8 sm:grid-cols-2 md:py-12"
        >
          <div>
            {prevPost ? (
              <Link href={`/blog/${prevPost.slug}`} className="group block">
                <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-muted">
                  ← Newer
                </span>
                <span className="font-display mt-1 block text-lg text-fg transition group-hover:text-accent">
                  {prevPost.title}
                </span>
              </Link>
            ) : null}
          </div>
          <div className="sm:text-right">
            {nextPost ? (
              <Link href={`/blog/${nextPost.slug}`} className="group block">
                <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-muted">
                  Older →
                </span>
                <span className="font-display mt-1 block text-lg text-fg transition group-hover:text-accent">
                  {nextPost.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}

      {others.length > 0 ? (
        <section className="container-site section-divider py-8 md:py-16">
          <h2 className="font-display text-lg tracking-tight text-fg md:text-xl">
            More notes
          </h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col gap-1 py-4 transition md:flex-row md:items-baseline md:justify-between md:gap-8"
                >
                  <span className="font-display text-lg text-fg transition group-hover:text-accent">
                    {p.title}
                  </span>
                  <span className="font-mono-meta text-xs text-muted md:text-right">
                    {p.date}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
