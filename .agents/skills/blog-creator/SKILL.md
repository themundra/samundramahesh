---
name: blog-creator
description: >-
  Create and publish new MDX blog posts for Samundra Mahesh's portfolio site in
  `content/blog/`. Use when the user asks to write, draft, or create a blog
  post, craft note, or essay for the portfolio.
---

# Blog Creator

Create `.mdx` blog posts in `content/blog/<slug>.mdx` that match the portfolio's voice, frontmatter schema, and Next.js MDX pipeline.

## Workflow

1. **Gather inputs (Read-Only)**
   - Check existing posts in `content/blog/` to avoid duplicate slugs, overlapping angles, or inconsistent tag casing.
   - **Do NOT create or edit any files yet.**

2. **Clarify with Smart MCQs Before Writing**
   - Ask as many targeted multiple-choice questions as needed to resolve all real ambiguities (typically 3–5 for a craft note, or more for a deep essay/case study; no artificial cap), in the chat response (using `ask_question`, or numbered MCQs if unavailable).
   - Give **4 concrete choices per question** by default (more when needed), with the **`(Recommended)`** option first, covering:
     1. **Format**: Short craft note (~120–200 words) vs. Structured essay vs. Case study vs. Technical walkthrough.
     2. **Angle / Thesis**: Concrete thesis directions tailored to the topic.
     3. **Slug & Tags**: Proposed kebab-case slug and tag combinations (reusing `Flutter`, `Product`, `Privacy`, `UI`, `Motion`, `Design`, `Process`, `Drone Hospital`, `Operations`, `Training` where they fit).
     4. **Publish Date & Media**: Today's date (`YYYY-MM-DD`) vs. custom date, and whether to include code blocks, tables, or `<ProductSurfaces />` / images.
   - Wait for the user's MCQ answers before creating or modifying any file.

3. **Create Post from MCQ Answers**
   - Use a concise, lowercase kebab-case filename: `content/blog/<slug>.mdx`.
   - Include all required `BlogFrontmatter` fields (defined in `lib/mdx.ts`):
     ```yaml
     ---
     title: "Specific, direct title"
     date: "YYYY-MM-DD"
     summary: "1–2 sentence summary for BlogRow cards and SEO meta description."
     tags:
       - TagOne
       - TagTwo
       - TagThree
     ---
     ```

4. **Write in the portfolio's voice**
   - **Author**: Samundra Mahesh (`@the.mundra`, Kathmandu, Nepal) — websites & app design/development (Flutter, Next.js, UI/UX, product decisions), creative/social content, and Drone Hospital Nepal.
   - **Tone**: Practical, opinionated, and concrete. Open with a clear thesis or observation, support it with real constraints or trade-offs, and close with a sharp takeaway. Zero filler or generic AI phrasing.
   - **Short craft note (default)**: 4–5 tight paragraphs (~120–200 words), no headings needed.
   - **Structured essay (when depth is needed)**: Use `##` and `###` headings, bullet lists, fenced code blocks, or GFM tables (`remark-gfm` is enabled).

5. **Follow MDX & layout constraints**
   - **Do not use `# ` (`h1`)** in the post body — `app/blog/[slug]/page.tsx` already renders the page `<h1>` from `frontmatter.title`. Start body headings at `##`.
   - Supported styled elements in `components/Prose.tsx`: `h2`, `h3`, `p`, `strong`, `a`, `ul`/`li`, `pre`, `table`, and `img` (constrained to `max-h-[28rem]`).
   - Only use `<ProductSurfaces />` as a custom MDX component unless new components are registered in `mdxComponents` in `lib/mdx.ts`.
   - If adding local images, place them under `public/images/blog/<slug>/` and reference them with `/images/blog/<slug>/<file>`.

6. **Verify**
   - Run `npm run build` to confirm `gray-matter` parsing, `next-mdx-remote` compilation, `generateStaticParams`, and `app/sitemap.ts` succeed without errors.
   - Report the created file path, slug (`/blog/<slug>`), and build result to the user.

