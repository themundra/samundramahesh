import {
  blogFrontmatterSchema,
  compileMdxContent,
  listMdxSlugs,
  readMdxFile,
  type BlogFrontmatter,
} from "./mdx";

export type BlogPost = BlogFrontmatter & {
  slug: string;
  readingTime: number;
};

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function listPosts(): BlogPost[] {
  return listMdxSlugs("blog")
    .map((slug) => {
      const file = readMdxFile("blog", slug);
      if (!file) return null;
      return {
        slug,
        ...blogFrontmatterSchema.parse(file.data),
        readingTime: estimateReadingTime(file.content),
      };
    })
    .filter((item): item is BlogPost => item !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string) {
  const file = readMdxFile("blog", slug);
  if (!file) return null;
  const frontmatter = blogFrontmatterSchema.parse(file.data);
  const content = await compileMdxContent(file.content);
  const readingTime = estimateReadingTime(file.content);
  return { slug, frontmatter, content, readingTime };
}
