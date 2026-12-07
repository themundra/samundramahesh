import { Section } from "@/components/Section";
import { BlogScanStrip } from "@/components/BlogScanStrip";
import { BlogFilterList } from "@/components/BlogFilterList";
import { Button } from "@/components/Button";
import { listPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";
import { blogPage } from "@/content/blog";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "Blog",
  description: `Notes on product craft, Flutter, and interface discipline by ${site.name}.`,
  path: "/blog",
});

export default function BlogPage() {
  const posts = listPosts();

  return (
    <>
      <Section
        eyebrow={blogPage.eyebrow}
        headline={blogPage.headline}
        support={blogPage.support}
      />

      <div className="container-site pb-4">
        <BlogScanStrip posts={posts} variant="snap" />
      </div>

      <section aria-label="All posts" className="pb-6 md:pb-12">
        <BlogFilterList posts={posts} />
      </section>

      <Section
        headline="Want to talk product?"
        support="If a note resonates — or you have a build in mind — send a short message."
      >
        <Button href="/contact">Get in touch</Button>
      </Section>
    </>
  );
}
