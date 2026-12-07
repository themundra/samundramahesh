---
name: implementation-planner
description: >-
  Create a phase-based implementation plan from a system audit or feature
  request under docs/implementation_<slug>/ with readme.md, phase1.md..phaseN.md
  (broken into Batches and Passes/Prompts), and checklist.md. Uses Graphify
  and the Pre-Feature Gate from 1-5-years-of-vibe-coding.mdx. Use when planning
  a new feature, refactor, or multi-step audit remediation.
---

# Implementation Planner

Turn a system audit or feature request into a structured, low-token, phase-based execution plan in `docs/implementation_<slug>/`.

## Output Directory Layout

```text
docs/implementation_<slug>/
├── readme.md      # Locked decisions, trust boundaries, scope/out-of-scope, file map, phase order
├── phase1.md      # Phase 1: Batches & Passes (e.g., Types, Tokens & UI Shell)
├── phase2.md      # Phase 2: Batches & Passes (e.g., Services, API & DB Wiring)
├── ...            # Additional phases as needed (Verification, Polish, SEO)
└── checklist.md   # Live Markdown checkboxes (- [ ]) across all phases, batches & passes
```

## Workflow

### Step 1: Graphify & Context Discovery
- Query the existing codebase before designing files:
  ```bash
  graphify query "<feature or audit topic>" --budget 1500
  ```
- Read `docs/implementation/README.md` or `docs/srs.md` (if present) to inherit locked stack, design tokens, and folder conventions.
- Check if a system audit file exists (e.g., from `system-audit` or `system-audit-type`) and map every P0/P1/P2 finding into concrete passes.

### Step 2: Enforce the Pre-Feature MCQ Gate (No Writes First)
- **Make NO changes to code or plan files yet.**
- Scale the number of MCQs to the **size and complexity of the feature or audit** (a few for a focused feature, or **10+ grouped MCQs** when planning a large feature or multi-point audit remediation—never cap artificially, never pad with trivial questions).
- Present MCQs in the chat response (using `ask_question`, or numbered MCQs if unavailable) with **4 concrete choices per question** by default (more when needed) and the **`(Recommended)`** option first, grouped cleanly to lock down:
  1. User roles, permissions, and trust boundaries (Dining Room / Kitchen / Vault)
  2. Core user flow & visual-first scope
  3. Data/API contracts & non-negotiable limits
  4. Edge cases (double-submit, bad input, offline/error states, mobile viewport)
  5. Audit findings / priority trade-offs (P0 vs. P1 vs. P2 deferral)
- Wait for the user's MCQ answers before writing any plan files (`readme.md`, `phase*.md`, `checklist.md`). Never edit application code during planning.

### Step 3: Design Phases → Batches → Passes
Follow the **Visual-First & Contract-First** order from `content/blog/1-5-years-of-vibe-coding.mdx`:
- **Phase 1**: Contracts, types, design tokens, and UI shell with mock/static data.
- **Phase 2**: Server routes, services (`lib/` or `services/`), DB/API wiring, and auth guards.
- **Phase 3+**: Edge cases, error/empty/loading states, SEO/metadata, mobile polish, and verification.

Each `phaseN.md` must contain:
- **Outcome & Dependencies**: 1-line goal + prerequisite phase.
- **Batches** (`## Batch N.1 — <Title>`): Sized so `1 Batch = 1 Fresh Chat Session`.
  - **Passes** (`### Pass N.1.1 — <Title>`): Exact target file paths, what to implement, trust boundary note, and acceptance check.
  - **Copy-Paste Prompt**: A tight, self-contained prompt block referencing `readme.md`, exact files, and `checklist.md`.

### Step 4: Write `readme.md` & `checklist.md`
- **`readme.md`**:
  - Locked decisions table (stack, routes, naming, boundaries)
  - In-scope vs. out-of-scope
  - Target file tree (new + modified files)
  - Phase index with links (`[phase1.md](./phase1.md)`, etc.)
- **`checklist.md`**:
  - Grouped by Phase → Batch → Pass with `- [ ]` checkboxes and exact file paths so `feature-builder` can resume any session in zero guesswork.

### Step 5: Sync Graph & Summarize
- Run `graphify update .` if helpful to index the new docs, or leave for code edits.
- Output a concise bulleted summary with clickable links to `readme.md`, `phase*.md`, and `checklist.md`, plus the recommended first batch to run with `feature-builder`.

