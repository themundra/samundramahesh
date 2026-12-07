---
name: system-audit
description: >-
  Run a full 12-point production system audit of the workspace using Graphify
  and targeted checks across Architecture & Code, Security & Cost, and
  Performance & UX. Use when the user asks for a full system audit, pre-launch
  review, codebase health check, or MVP production readiness audit.
---

# System Audit (Full 12-Point Gate)

Perform a token-optimal, evidence-backed full system audit modeled on the **12-Point MVP Production Audit** in `content/blog/1-5-years-of-vibe-coding.mdx`.

## Token & Gemini Optimization Rules

1. **Graphify first — never blind-scan**: Run `graphify query` and check `graphify-out/GRAPH_REPORT.md` freshness (`git rev-parse HEAD`) before reading source files.
2. **Locate before reading**: Use `rg -n` to find exact call sites, then `read_file` with tight `StartLine`/`EndLine` ranges (<120 lines).
3. **Run deterministic checks once**: Batch `npx tsc --noEmit`, `npm run lint`, and `npm run build` (only if needed) rather than guessing type/build issues.
4. **Evidence only**: Every finding must cite an exact `file:line` and observed behavior. Never invent issues or fill gaps.
5. **Read-only audit — no code edits**: Never modify application code or files during the audit. Ask concise MCQs after presenting the report and apply changes only after the user answers.

## Workflow

### Step 1: Graphify & Repo Reconnaissance
- Check graph freshness and structure:
  ```bash
  git rev-parse --short HEAD && graphify query "architecture routes services components env security" --budget 1500
  ```
- If `graphify-out/graph.json` is missing or stale, run `graphify update .` (AST-only, zero API cost) or `/graphify`.
- Read `package.json` and check `docs/` (`srs.md`, `architecture.md`, `implementation/`) if present.

### Step 2: Run the 12-Point Audit (3 Buckets)

#### Bucket A — Architecture & Code (1–4)
1. **Folder Structure**: Verify clean separation (`app/`, `components/`, `features/`, `services/` or `lib/`, `types/`, `content/`). Flag God files (>300 lines with mixed concerns).
2. **Logic Separation**: Confirm UI components (`components/`, client `app/` pages) do not import DB/email/secret clients directly or embed raw fetch/business logic that belongs in `lib/` or `services/`.
3. **Type Safety**: Run `npx tsc --noEmit` and `npm run lint`. Flag `any`, `@ts-ignore`, or unvalidated external payloads.
4. **Docs Sync**: Check if `docs/`, `README.md`, and `graphify-out/` match actual routes, env vars, and schemas.

#### Bucket B — Security & Cost (5–8)
5. **App Security**:
   - Search `NEXT_PUBLIC_` usage — ensure no private API keys (`RESEND_API_KEY`, DB service keys, secrets) leak to client bundles.
   - Verify server routes (`app/api/**`) validate inputs (e.g., `zod`), enforce auth/permissions, and apply rate limiting where appropriate.
6. **DB & API Costs**:
   - Inspect `useEffect`, polling, and data-fetching hooks for infinite re-fetch loops, missing dependency arrays, or unbounded queries.
7. **Error Handling**:
   - Check `not-found.tsx`, `error.tsx`, API `try/catch` blocks, and form/action failure states for friendly fallbacks and no silent swallowed errors.
8. **Q&A / Contract Alignment**:
   - Verify edge cases (bad input, double-submit, missing env vars, empty states) against `docs/srs.md` or `docs/implementation/` locks.

#### Bucket C — Performance & UX (9–12)
9. **Speed & Bundles**:
   - Flag unnecessary `'use client'` directives, heavy client imports, unoptimized `<img>` tags instead of `next/image`, and waterfall fetches. (Apply `react-best-practices` rules when inspecting React/Next.js code.)
10. **UX States**:
    - Verify loading, empty, error, disabled/submitting, and mobile/touch states (`mobile-native` checks: `100dvh`, tap targets, safe areas, input zoom).
11. **SEO & Meta**:
    - Check `app/layout.tsx` metadata, per-route `generateMetadata`, Open Graph tags, `app/sitemap.ts`, and `app/robots.ts`.
12. **Live Staging / Build Parity**:
    - Run `npm run build` to verify static/dynamic route generation and MDX compilation. If Vercel is linked, note `vercel` preview/env checks (via `vercel-cli` / `verification` skills).

### Step 3: Output Format (Concise & Actionable)

Present a tight, scannable report — **no filler prose, no pasted file contents**:

1. **Summary Scorecard**: 12-row compact table (`# | Check | Status (PASS / WARN / FAIL) | Key Evidence`).
2. **Findings by Severity**:
   - **P0 (Blocker / Security / Broken Build)**
   - **P1 (Architecture / Cost / UX Gap)**
   - **P2 (Polish / Docs / Optimization)**
   - Each bullet: `[file:line](file:///abs/path#L10) — Issue → Concrete fix`.
3. **Next-Step MCQs (Required Before Any Changes)**:
   - Scale the number of MCQs to the **size of the audit and number of findings**—from 3–4 for a clean codebase up to **10+ grouped MCQs** (by P0 / P1 / P2 or Architecture / Security / UX) when the audit surfaces many decisions or trade-offs. Never cap artificially and never pad with filler.
   - Present MCQs in the chat response (using `ask_question`, or numbered MCQs if unavailable) with **4 concrete choices per question** by default (more when needed) and the **`(Recommended)`** option first, covering:
     - **Action Scope**: Report only (no edits) vs. P0 blockers only vs. P0 + P1 vs. Full remediation.
     - **Finding-Specific Decisions**: Per-finding fix strategy wherever multiple valid fixes or trade-offs exist.
     - **Execution Mode**: `surgical-patch` vs. `implementation-planner` vs. `feature-builder` vs. defer.
     - **Persist Report**: Save to `docs/implementation/audit-system-<YYYY-MM-DD>.md` vs. Keep in chat only.
   - Wait for the user's MCQ answers before creating or modifying any files.

