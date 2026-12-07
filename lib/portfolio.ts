import {
  compileMdxContent,
  listMdxSlugs,
  portfolioFrontmatterSchema,
  readMdxFile,
  type PortfolioFrontmatter,
} from "./mdx";

export type PortfolioItem = PortfolioFrontmatter & {
  slug: string;
};

export function listPortfolio(): PortfolioItem[] {
  return listMdxSlugs("portfolio")
    .map((slug) => {
      const file = readMdxFile("portfolio", slug);
      if (!file) return null;
      return { slug, ...portfolioFrontmatterSchema.parse(file.data) };
    })
    .filter((item): item is PortfolioItem => item !== null)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getFeaturedPortfolio(): PortfolioItem[] {
  return listPortfolio().filter((p) => p.featured).slice(0, 3);
}

export async function getPortfolioBySlug(slug: string) {
  const file = readMdxFile("portfolio", slug);
  if (!file) return null;
  const frontmatter = portfolioFrontmatterSchema.parse(file.data);
  const content = await compileMdxContent(file.content);
  return { slug, frontmatter, content };
}
