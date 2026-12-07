# System Audit — 2026-12-07

Full 12-Point MVP Production Audit at commit `c95bbc9`.

## Summary Scorecard

| # | Check | Status | Key Evidence |
| --- | --- | --- | --- |
| 1 | Folder Structure | **PASS** | Clean `app/`, `components/`, `content/`, `lib/` split; largest file is `content/services.ts` (247 lines). |
| 2 | Logic Separation | **PASS** | UI components never import `fs` or `resend`; MDX & Resend isolated to `lib/` and `app/api/contact/route.ts`. |
| 3 | Type Safety | **FAIL** | `npx tsc --noEmit` passes, but `npm run lint` fails on `components/motion/Reveal.tsx:24` (`react-hooks/set-state-in-effect`). |
| 4 | Docs Sync | **WARN** | `graphify-out/` matches `c95bbc9`, but `docs/implementation/README.md` omits `/cv`, `/services/[slug]`, `/manifest.webmanifest`. |
| 5 | App Security | **WARN** | No `NEXT_PUBLIC_` secret leaks; `zod` + IP rate limit on `/api/contact`, but in-memory `hits` Map & `onboarding@resend.dev` sender. |
| 6 | DB & API Costs | **PASS** | No DB; only 2 `useEffect` hooks (`MobileRouteSync.tsx`, `Reveal.tsx`), zero polling or unbounded fetches. |
| 7 | Error Handling | **WARN** | `app/not-found.tsx` and API `try/catch` + 503 fallback exist, but no `app/error.tsx` boundary. |
| 8 | Q&A / Contract Alignment | **PASS** | Double-submit guarded (`status === "loading"`), `RESEND_API_KEY` 503 → `mailto:` fallback, invalid slugs → `notFound()`. |
| 9 | Speed & Bundles | **WARN** | Only 9 `'use client'` files, `next/image` used; `Reveal.tsx:33` remounts `motion.div` via `key` toggle on mount. |
| 10 | UX States | **PASS** | `ContactForm.tsx` covers `idle/loading/success/error/unavailable`; `globals.css` has `100dvh`, safe areas, `16px` inputs. |
| 11 | SEO & Meta | **WARN** | `layout.tsx`, `sitemap.ts`, `robots.ts`, `public/og/default.png` present, but `createMetadata()` in `lib/seo.ts` is unused. |
| 12 | Live Staging / Build Parity | **PASS** | `npm run build` compiled cleanly and generated all 27/27 static/SSG routes. |

## Findings by Severity

### P0
- `components/motion/Reveal.tsx:22-25` — `npm run lint` fails (`react-hooks/set-state-in-effect`) due to synchronous `setRootReady(true)` inside `useEffect`, plus `key={rootReady ? ...}` (`L33`) remounts `motion.div` after hydration.

### P1
- `lib/seo.ts:12-45` — `createMetadata()` is defined with per-route `openGraph`, `twitter`, and canonical `url`, but all routes return plain `{ title, description }`.
- `app/api/contact/route.ts:11-25,69` — In-memory `hits` Map never prunes expired entries; `onboarding@resend.dev` used as sender.
- `app/not-found.tsx` — Missing `app/error.tsx` runtime error boundary.
- `lib/blog.ts:17,26` & `lib/portfolio.ts:17,30` — MDX frontmatter cast without runtime `zod` validation.

### P2
- `docs/implementation/README.md:25-35` — Route list and seed post list out of date relative to `/cv`, `/services/[slug]`, `/manifest.webmanifest`, and newer blog posts.

