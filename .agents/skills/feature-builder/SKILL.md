---
name: feature-builder
description: >-
  Execute a phase-based implementation plan (docs/implementation_xxx/ or
  docs/implementation/) smartly and optimally, one batch/phase at a time.
  Uses Graphify to inspect dependencies, runs required type/lint/build tests,
  updates checklist.md, and returns minimal bulleted output plus a step-wise
  user smoke test.
---

# Feature Builder

Implement a planned phase or batch from `docs/implementation_<slug>/` (or `docs/implementation/`) with minimal token waste, strict quality gates, and a clear user smoke test.

## Token & Execution Rules

1. **Read only the active slice**: Read `readme.md`, `checklist.md`, and **only** the current `phaseN.md` (and current Batch). Never load unrelated phase files into context.
2. **Graphify before editing**: Run `graphify query "<target symbols/files>" --budget 1200` to map callers, shared helpers, and imports before modifying code.
3. **Reuse existing patterns**: Check existing components/helpers via Graphify rather than duplicating logic.
4. **Respect trust boundaries**: Keep UI (`components/`, `app/**/page.tsx`) separate from server/DB/email logic (`lib/`, `services/`, `app/api/`).
5. **Minimal output**: Never dump code blocks or verbose narration in your final reply. Use tight bullet points + a numbered user smoke test.

## Workflow

### Step 1: Orient (Read-Only)
- Read `readme.md` and `checklist.md` in the target `docs/implementation_*` folder to find the next unchecked Batch/Pass (`- [ ]`).
- Read that Batch's section in `phaseN.md`.
- Run `graphify query` on the target files/symbols to check dependents and existing conventions.
- **Make NO code or file changes yet.**

### Step 2: Clarify Before Editing (Smart MCQ Gate)
- Scale the number of MCQs to the **actual size and ambiguity of the active Batch** (from a few for a small UI pass up to **10+ grouped questions** for complex multi-file/API batches—never cap artificially, never pad with fluff).
- Present MCQs in the chat response (using `ask_question`, or numbered MCQs if unavailable) with **4 distinct, concrete choices per question** by default (more when needed) and the **`(Recommended)`** option first, covering:
  - Implementation choices, data/API contracts, and trust-boundary decisions.
  - Edge-case fallbacks (loading, empty, disabled submit, invalid input, mobile viewport).
  - Scope confirmation (proceed with planned Passes as written, adjust, or split).
- Wait for the user's MCQ answers before making any code or `checklist.md` edits.

### Step 3: Implement Pass-by-Pass
- Apply the user's MCQ decisions and execute each Pass in the Batch in order (Types/Tokens → UI Shell → Services/API → Edge Cases).
- Apply `react-best-practices` for React/Next.js performance and `mobile-native` for touch/viewport UI work.
- Handle failure states explicitly (loading, empty, disabled submit, API validation/error fallback).

### Step 4: Required Verification
Run the applicable checks after your final edit in the Batch:
1. `npx tsc --noEmit` — must pass with 0 errors.
2. `npm run lint` — must pass (or report exact pre-existing vs. new warnings).
3. `npm run build` — run when routes, MDX, metadata, or server/client boundaries changed.
4. `graphify update .` — keep `graphify-out/graph.json` synced after code changes.

### Step 5: Update `checklist.md`
- Mark completed Passes and Batches `[x]` in `checklist.md`, and note the next pending Batch/Pass.

### Step 6: Final Response Format (Strict)

1. **Completed (Bulleted)**:
   - Batch/Pass name and clickable link to updated `checklist.md`
   - `- [file](file:///abs/path#L10) — 1-line summary of what was built/updated`
2. **Verification (Bulleted)**:
   - `- tsc --noEmit`: PASS/FAIL
   - `- lint`: PASS/FAIL
   - `- build`: PASS/FAIL (if run)
   - `- graphify update .`: updated
3. **User Smoke Test (Step-Wise)**:
   Provide a numbered, click-by-click verification guide for the user:
   - `1. Open <URL / route> (desktop + mobile viewport if UI changed).`
   - `2. Perform <specific action / form input / edge case>.`
   - `3. Expected: <exact visual state, redirect, or API response>.`
   - `4. Edge case check: <e.g., invalid input / empty state / double-click> → Expected: <fallback behavior>.`
4. **Next**:
   - Name the next unchecked Batch/Pass (and recommend starting a fresh chat for the next Batch if appropriate).

