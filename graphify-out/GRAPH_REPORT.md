# Graph Report - samundramahesh  (2026-12-08)

## Corpus Check
- 106 files · ~31,070 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .example 1, (none) 1, .ico 1)

## Summary
- 553 nodes · 978 edges · 44 communities (33 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c95bbc9c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- package.json
- implementation/README.md
- mdx.ts
- blog/[slug]/page.tsx
- IMPLEMENTATION_PLAN.md
- layout.tsx
- compilerOptions
- Design system: “Ink Studio”
- Button
- Step 2: Run the 12-Point Audit (3 Buckets)
- services/page.tsx
- Implementation Docs — Samundra Portfolio (Ink Studio)
- Stage 01: The Foundation (Before You Open Your IDE)
- Phase 7 — Polish + content parity
- trackify.mdx
- Phase 2 — Design system + shell
- courier-direct.mdx
- falanocollege.mdx
- Audit — Individual service pages
- Audit — Home page rework
- Audit — Portfolio redesign (services parity)
- Audit — Services lineup refresh (Rishikesh-inspired)
- AGENTS.md
- postcss.config.mjs
- Workflow
- Findings by Severity
- Workflow
- Surgical Patch
- System Audit (Single Type: 1 of 12)
- Phase 3 — MDX pipeline + Portfolio
- Phase 4 — Services + Experience
- Phase 6 — Contact + SEO
- Batch 0.1 — Write plan file + init repo
- Batch 1.1 — Create Next.js app in current folder
- Batch 5.1 — Seed posts + blog routes

## God Nodes (most connected - your core abstractions)
1. `next` - 31 edges
2. `TextLink()` - 23 edges
3. `Button()` - 22 edges
4. `react` - 21 edges
5. `Section()` - 19 edges
6. `site` - 18 edges
7. `compilerOptions` - 16 edges
8. `createMetadata()` - 15 edges
9. `HorizontalScrollRail()` - 14 edges
10. `listPosts()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `P1` --references--> `createMetadata()`  [INFERRED]
  docs/implementation/audit-system-2026-12-07.md → lib/seo.ts
- `Summary Scorecard` --references--> `createMetadata()`  [INFERRED]
  docs/implementation/audit-system-2026-12-07.md → lib/seo.ts
- `Workflow` --references--> `BlogFrontmatter`  [INFERRED]
  .agents/skills/blog-creator/SKILL.md → lib/mdx.ts
- `generateStaticParams()` --calls--> `listPosts()`  [EXTRACTED]
  app/blog/[slug]/page.tsx → lib/blog.ts
- `BlogPostPage()` --calls--> `Button()`  [EXTRACTED]
  app/blog/[slug]/page.tsx → components/Button.tsx

## Import Cycles
- None detected.

## Communities (44 total, 11 thin omitted)

### Community 0 - "Button"
Cohesion: 0.16
Nodes (19): BlogPage(), metadata, HomePage(), BlogScanStrip(), BlogScanStripProps, BlogTeaser(), ExperienceItem(), ExperienceListClient() (+11 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (47): bodySchema, hits, POST(), rateLimit(), eslintConfig, dependencies, framer-motion@^14.0.0, gray-matter@^4.0.3 (+39 more)

### Community 3 - "mdx.ts"
Cohesion: 0.11
Nodes (19): Blog Creator, Workflow, HorizontalScrollRail(), onScroll(), INITIAL_METRICS, measure(), ScrollMetrics, MdxPre() (+11 more)

### Community 4 - "blog/[slug]/page.tsx"
Cohesion: 0.07
Nodes (46): BlogPostPage(), generateMetadata(), generateStaticParams(), Props, metadata, PortfolioPage(), generateMetadata(), generateStaticParams() (+38 more)

### Community 5 - "IMPLEMENTATION_PLAN.md"
Cohesion: 0.05
Nodes (36): Batch 0.1 â€” Write plan file + init repo, Batch 1.1 â€” Create Next.js app in current folder, Batch 2.1 â€” Tokens, fonts, globals, primitives, Batch 2.2 â€” Header, footer, nav motion, Batch 2.3 â€” Home hero composition only, Batch 3.1 â€” MDX lib + content helpers, Batch 3.2 â€” Portfolio list + WorkRow + Trackify case study, Batch 3.3 â€” Home below-fold: SelectedWork (+28 more)

### Community 6 - "layout.tsx"
Cohesion: 0.08
Nodes (29): dmSans, jetbrains, metadata, RootLayout(), syne, viewport, Channel, MobileRouteSync() (+21 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Design system: “Ink Studio”"
Cohesion: 0.11
Nodes (17): Color tokens (CSS variables), Component inventory (thin), Content model (MDX), Decisions locked, Design system: “Ink Studio”, Implementation order, Key UI pieces, Motion (2–3 only) (+9 more)

### Community 9 - "Button"
Cohesion: 0.11
Nodes (21): ContactPage(), metadata, CvBlock(), CvPage(), metadata, Button(), ButtonProps, isInternalHref() (+13 more)

### Community 10 - "Step 2: Run the 12-Point Audit (3 Buckets)"
Cohesion: 0.20
Nodes (9): Bucket A — Architecture & Code (1–4), Bucket B — Security & Cost (5–8), Bucket C — Performance & UX (9–12), Step 1: Graphify & Repo Reconnaissance, Step 2: Run the 12-Point Audit (3 Buckets), Step 3: Output Format (Concise & Actionable), System Audit (Full 12-Point Gate), Token & Gemini Optimization Rules (+1 more)

### Community 11 - "services/page.tsx"
Cohesion: 0.23
Nodes (10): metadata, ServicesPage(), ServiceBlock(), ServiceScanStrip(), ServiceScanStripProps, Service, ServiceProcessStep, ServiceProof (+2 more)

### Community 12 - "Implementation Docs — Samundra Portfolio (Ink Studio)"
Cohesion: 0.17
Nodes (12): Component inventory (thin — do not invent Card/Badge/StatStrip), Contact / identity (exact), Definition of done (v1), Design tokens (exact CSS variables in `globals.css`), Execution protocol (every batch), Implementation Docs — Samundra Portfolio (Ink Studio), Locked decisions (non-negotiable), Phase index (+4 more)

### Community 13 - "Stage 01: The Foundation (Before You Open Your IDE)"
Cohesion: 0.11
Nodes (17): 1. Keep Data Flow & Trust Boundaries Explicit, 1. Track Progress with Live Checklists, 1. Treat `docs/` as Long-Term Memory, 2. Co-Write a Strict SRS (`docs/srs.md`), 2. Run the 12-Point MVP Production Audit, 2. Separate Always-On Rules from On-Demand Skills, 3. Map Dependencies with Graphify, 3. Specify Edge Cases, Not Just the Happy Path (+9 more)

### Community 14 - "Phase 7 — Polish + content parity"
Cohesion: 0.18
Nodes (11): Acceptance, Acceptance, Acceptance, Batch 7.1 — Motion audit + a11y + responsive, Batch 7.2 — Final migrate from live site + assets, Batch 7.3 — Home contact CTA close, Phase 7 — Polish + content parity, Phase exit (+3 more)

### Community 15 - "trackify.mdx"
Cohesion: 0.29
Nodes (6): Downloads, Key features, Overview, Problem, Product surfaces, Technology

### Community 16 - "Phase 2 — Design system + shell"
Cohesion: 0.18
Nodes (11): Acceptance, Acceptance, Acceptance, Batch 2.1 — Tokens, fonts, globals, primitives, Batch 2.2 — Header, footer, nav motion, Batch 2.3 — Home hero composition only, Phase 2 — Design system + shell, Phase exit (+3 more)

### Community 17 - "courier-direct.mdx"
Cohesion: 0.33
Nodes (5): Decisions, Outcome, Overview, Problem, Role

### Community 18 - "falanocollege.mdx"
Cohesion: 0.33
Nodes (5): Decisions, Outcome, Overview, Problem, Role

### Community 19 - "Audit — Individual service pages"
Cohesion: 0.33
Nodes (5): Audit — Individual service pages, Current gaps, Decision, Out of scope, Request

### Community 20 - "Audit — Home page rework"
Cohesion: 0.40
Nodes (4): Audit — Home page rework, Decision, Home gaps, Pattern from services / portfolio

### Community 21 - "Audit — Portfolio redesign (services parity)"
Cohesion: 0.40
Nodes (4): Audit — Portfolio redesign (services parity), Keep, Portfolio gaps, Services pattern to mirror

### Community 22 - "Audit — Services lineup refresh (Rishikesh-inspired)"
Cohesion: 0.40
Nodes (4): Audit — Services lineup refresh (Rishikesh-inspired), Decision, Findings, Request

### Community 33 - "Workflow"
Cohesion: 0.20
Nodes (9): Feature Builder, Step 1: Orient (Read-Only), Step 2: Clarify Before Editing (Smart MCQ Gate), Step 3: Implement Pass-by-Pass, Step 4: Required Verification, Step 5: Update `checklist.md`, Step 6: Final Response Format (Strict), Token & Execution Rules (+1 more)

### Community 34 - "Findings by Severity"
Cohesion: 0.29
Nodes (6): Findings by Severity, P0, P1, P2, Summary Scorecard, System Audit — 2026-12-07

### Community 35 - "Workflow"
Cohesion: 0.22
Nodes (8): Implementation Planner, Output Directory Layout, Step 1: Graphify & Context Discovery, Step 2: Enforce the Pre-Feature MCQ Gate (No Writes First), Step 3: Design Phases → Batches → Passes, Step 4: Write `readme.md` & `checklist.md`, Step 5: Sync Graph & Summarize, Workflow

### Community 36 - "Surgical Patch"
Cohesion: 0.50
Nodes (3): Rules (Strict), Surgical Patch, Workflow

### Community 37 - "System Audit (Single Type: 1 of 12)"
Cohesion: 0.50
Nodes (3): System Audit (Single Type: 1 of 12), The 12 Audit Types, Workflow

### Community 38 - "Phase 3 — MDX pipeline + Portfolio"
Cohesion: 0.18
Nodes (11): Acceptance, Acceptance, Acceptance, Batch 3.1 — MDX lib + content helpers, Batch 3.2 — Portfolio list + WorkRow + Trackify case study, Batch 3.3 — Home below-fold: SelectedWork, Phase 3 — MDX pipeline + Portfolio, Phase exit (+3 more)

### Community 39 - "Phase 4 — Services + Experience"
Cohesion: 0.18
Nodes (11): Acceptance, Acceptance, Acceptance, Batch 4.1 — Content modules, Batch 4.2 — Services page + home ServicesPreview, Batch 4.3 — Experience on home, Phase 4 — Services + Experience, Phase exit (+3 more)

### Community 40 - "Phase 6 — Contact + SEO"
Cohesion: 0.25
Nodes (8): Acceptance, Acceptance, Batch 6.1 — Contact form + API, Batch 6.2 — SEO + sitemap + OG, Phase 6 — Contact + SEO, Phase exit, Prompt (copy-paste), Prompt (copy-paste)

### Community 41 - "Batch 0.1 — Write plan file + init repo"
Cohesion: 0.40
Nodes (5): Acceptance, Batch 0.1 — Write plan file + init repo, Phase 0 — Persist plan + git baseline, Phase exit, Prompt (copy-paste)

### Community 42 - "Batch 1.1 — Create Next.js app in current folder"
Cohesion: 0.40
Nodes (5): Acceptance, Batch 1.1 — Create Next.js app in current folder, Phase 1 — Scaffold, Phase exit, Prompt (copy-paste)

### Community 43 - "Batch 5.1 — Seed posts + blog routes"
Cohesion: 0.40
Nodes (5): Acceptance, Batch 5.1 — Seed posts + blog routes, Phase 5 — Blog, Phase exit, Prompt (copy-paste)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `layout.tsx` to `Button`, `package.json`, `mdx.ts`, `blog/[slug]/page.tsx`, `Button`, `services/page.tsx`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.054693877551020405 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `Button`, `package.json`, `mdx.ts`, `blog/[slug]/page.tsx`, `layout.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `mdx.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `createMetadata()` connect `blog/[slug]/page.tsx` to `Button`, `Button`, `Findings by Severity`, `services/page.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `blog/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07374890254609306 - nodes in this community are weakly interconnected._
- **Should `IMPLEMENTATION_PLAN.md` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._