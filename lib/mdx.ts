import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ReactElement } from "react";
import { z } from "zod";
import { ProductSurfaces } from "@/components/ProductSurfaces";
import { MdxPre, MdxTable } from "@/components/MdxScrollBlock";

const mdxComponents = {
  ProductSurfaces,
  table: MdxTable,
  pre: MdxPre,
};

export const portfolioFrontmatterSchema = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  status: z.string(),
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  cover: z.string(),
  featured: z.boolean().default(false),
});

export type PortfolioFrontmatter = z.infer<typeof portfolioFrontmatterSchema>;

export const blogFrontmatterSchema = z.object({
  title: z.string(),
  date: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
});

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

const contentRoot = path.join(process.cwd(), "content");

export function readMdxFile(dir: "portfolio" | "blog", slug: string) {
  const filePath = path.join(contentRoot, dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(raw);
  return { content, data, slug, filePath };
}

export function listMdxSlugs(dir: "portfolio" | "blog") {
  const dirPath = path.join(contentRoot, dir);
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function compileMdxContent(
  source: string,
): Promise<ReactElement> {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });
  return content;
}
