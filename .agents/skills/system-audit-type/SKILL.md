---
name: system-audit-type
description: >-
  Run a targeted single-type audit for one of the 12 MVP production audit
  categories (Folder Structure, Logic Separation, Type Safety, Docs Sync, App
  Security, DB Costs, Error Handling, Q&A Audit, Speed, UX States, SEO & Meta,
  Live Staging). Use when the user asks to audit a specific area or passes an
  audit type name or number (1-12).
---

# System Audit (Single Type: 1 of 12)

Run a deep, token-efficient audit on **one** of the 12 audit types from `content/blog/1-5-years-of-vibe-coding.mdx`.

## The 12 Audit Types

| # | Slug | Focus |
| :--- | :--- | :--- |
| 1 | `folder-structure` | File separation, directory boundaries, oversized/mixed-concern files |
| 2 | `logic-separation` | Keep DB/API/email calls out of UI components; enforce `lib/` or `services/` boundary |
| 3 | `type-safety` | `tsc --noEmit`, ESLint, strict types, `any` / unsafe casts, schema validation |
| 4 | `docs-sync` | `docs/`, `README.md`, `IMPLEMENTATION_PLAN.md`, and `graphify-out/` parity with code |
| 5 | `app-security` | `NEXT_PUBLIC_` exposure, `.env` boundaries, API route auth, input validation, rate limits |
| 6 | `db-costs` | `useEffect` loops, unbounded fetches, missing cache/revalidation, runaway reads |
| 7 | `error-handling` | `error.tsx`, `not-found.tsx`, API `try/catch`, form/network failure fallbacks |
| 8 | `qa-audit` | Pre-edit ambiguity & edge-case check; interview user with concise MCQs before changes |
| 9 | `speed` | Client/server split (`'use client'`), bundle weight, `next/image`, waterfalls (`react-best-practices`) |
| 10 | `ux-states` | Loading, empty, error, disabled/submit states, mobile viewport & touch (`mobile-native`) |
| 11 | `seo-meta` | Metadata templates, `generateMetadata`, OG tags, `sitemap.ts`, `robots.ts` |
| 12 | `live-staging` | `npm run build` parity, env vars, Vercel preview/deployment checks (`vercel-cli`, `verification`) |

## Workflow

1. **Resolve Audit Type (Read-Only)**:
   - Match user input to `#1–12` or slug. If unspecified, present a concise MCQ (`ask_question` or numbered chat MCQs) to pick the audit type and target scope before proceeding.
   - **Make NO changes to code or files during the audit.**
2. **Scope with Graphify First**:
   - Run `graphify query "<audit-type keywords>" --budget 1200` (and `graphify path` / `graphify explain` if tracing callers or data flow).
   - If `graphify-out/graph.json` is stale after recent edits, run `graphify update .`.
3. **Inspect Only Relevant Slices**:
   - Use `rg -n` to pinpoint matching patterns, then `read_file` with targeted `StartLine`/`EndLine` bounds.
   - Run only the command(s) relevant to that type (e.g., `npx tsc --noEmit` for #3, `npm run build` for #12).
   - For type **#8 (`qa-audit`)**: inspect the target feature's code and `docs/`, then ask concise MCQs to resolve ambiguities and edge cases **without editing any files**.
4. **Report Concisely & Ask Smart Next-Step MCQs**:
   - **Audit Type & Scope**: Name + files/nodes inspected.
   - **Status**: `PASS` | `WARN` | `FAIL`.
   - **Findings (bulleted)**: Severity (`P0`/`P1`/`P2`), clickable `file:line`, what is wrong, and exact fix.
   - **Next-Step MCQs (Required Before Any Changes)**: Scale the number of MCQs to the **size of the findings** (a few for 1–2 issues, or **10+ grouped MCQs** for large audits or `#8 qa-audit` ambiguity checks—never cap artificially). Present MCQs in the chat response (using `ask_question`, or numbered MCQs if unavailable) with **4 concrete choices per question** by default (more when needed) and the **`(Recommended)`** option first, covering finding-level fix choices, execution mode (`surgical-patch` vs. `implementation-planner` vs. report-only), and scope. Wait for the user's MCQ answers before making any changes.

