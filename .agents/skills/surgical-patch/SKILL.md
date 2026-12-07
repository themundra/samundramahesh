---
name: surgical-patch
description: >-
  Make small, precise, token-optimal code changes in the application without
  bloated context or verbose output. Uses Graphify to check callers before
  editing, applies minimal diffs, runs targeted verification, and summarizes
  work in concise bullet points. Use for bug fixes, small UI/copy tweaks, or
  isolated single-concern edits.
---

# Surgical Patch

Apply small, safe, high-precision edits using minimal input and output tokens.

## Rules (Strict)

- **No blind file reads**: Locate targets with `graphify query` / `rg -n` first, then `read_file` only the relevant line range (<100 lines).
- **Check blast radius first**: Before editing any shared function, type, or component, run `graphify query "<symbol>" --budget 1000` (or `graphify explain "<symbol>"`) to see all callers and dependents.
- **Minimal diff only**: Touch only the lines required for the patch. Zero drive-by refactors, zero unrequested formatting changes.
- **No verbose output**: Never paste full files or long code blocks in your final response. Summarize strictly in tight bullet points.

## Workflow

1. **Locate & Check Callers (Read-Only)**:
   - Run `graphify query "<target symbol or feature>" --budget 1000` and/or `rg -n "<pattern>"` to find exact file paths and line numbers.
   - Read only the target block (`StartLine`..`EndLine`).
   - **Make NO code or file changes yet.**
2. **Clarify Before Editing (Smart MCQ Gate)**:
   - Scale the number of MCQs to the **actual blast radius and ambiguity** (1–3 for an obvious isolated tweak, or more whenever callers, side effects, or edge cases branch—never cap artificially).
   - Present MCQs in the chat response (using `ask_question`, or numbered MCQs if unavailable) with **4 concrete choices per question** by default (more when needed) and the **`(Recommended)`** option first, confirming:
     - Exact fix approach or behavior when multiple valid options exist.
     - Edge-case / fallback behavior and caller impact.
     - Target scope (exact files/symbols to touch).
   - Wait for the user's MCQ answers before applying any edit.
3. **Apply Minimal Edit**:
   - Apply the user's MCQ decisions using `edit_file` with exact surrounding context.
   - If the change touches React/Next.js performance or mobile UI, apply `react-best-practices` or `mobile-native` rules inline without extra exploration.
   - Keep trust boundaries intact (no DB/secret logic in client components).
4. **Verify & Sync Graph**:
   - Run the smallest relevant check: `npx tsc --noEmit` (and `npm run lint` or targeted test if applicable).
   - Run `graphify update .` so `graphify-out/graph.json` stays current (AST-only, zero API cost).
5. **Respond in Bullet Points Only**:
   - **Changed**: `- [file](file:///abs/path#L10-L20) — 1-line summary of change`
   - **Verified**: `- Command(s) run and exact pass/fail result`
   - **Graph**: `- graphify update . status` (if code files changed)

