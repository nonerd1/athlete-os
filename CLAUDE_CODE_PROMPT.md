# Prompt for Claude Code (paste everything below the line)

How to use: open Claude Code in the `athlete-os` repo (it already holds `ATHLETE_OS_PLAN.md`, `WEBSITE_PLAN.md`, `WEBSITE_STRUCTURE.md`, `ATHLETE_OS_DESIGN_TOOLS.md` and the `reference/` images), then paste the prompt below. Optional: add your background photo as `public/backgrounds/user.jpg` (landscape, original size).

---

You are building **Athlete OS**, a private personal **website** (not a native app) for one user (me), to run my 2027 strength-and-lean-physique plan. I use it in a browser on my Mac and my iPhone. Treat this like a senior designer and senior engineer building a polished product, not a template.

## Step 0 — Read before you write any code
1. Read, in this order: `ATHLETE_OS_PLAN.md`, `WEBSITE_PLAN.md`, `WEBSITE_STRUCTURE.md`, `ATHLETE_OS_DESIGN_TOOLS.md`, and `CLAUDE.md` if present.
2. Look at the images in `reference/`. I want the same **feel** (big plain-language headline per page, frosted-glass cards, moody background, calm premium look, theme switcher). Do **not** copy its triathlon content or any text verbatim. Do not reproduce any logo or brand marks.
3. Design tools: use **Impeccable** (`/impeccable ...` commands) and the **dataviz** skill as described in `ATHLETE_OS_DESIGN_TOOLS.md`. **Do NOT use the `frontend-design` or `frontend-design-ultimate` skill.**
4. Then reply with: (a) a 10-line summary, (b) any **blocking** questions (everything in `WEBSITE_PLAN.md` sections 2-3 is decided unless marked OPEN), (c) your stack confirmation. Wait only if you have blocking questions.

## What to build, in phases (stop and show me after each phase)

### Phase 0 — Design lock (demo data only, no database yet)
- Create the Next.js (App Router) + TypeScript + Tailwind + shadcn/ui + Lucide + Recharts project (`WEBSITE_PLAN.md` section 4).
- Run `/impeccable init` (writes `PRODUCT.md`), then write `DESIGN.md` with the shared system and all four themes (Glass, Calm, Editorial, Night) per `WEBSITE_PLAN.md` section 5. Implement them as design tokens. Zero hardcoded colors, fonts or spacing in components.
- Build the app shell: sidebar (Mac), bottom tab bar (iPhone: Today, Train, Nutrition, Plan), header with theme switcher, gear and demo pill, floating "+" and the Quick-add sheet/dialog (forms render and validate; saving writes to in-memory demo state).
- Build all pages (Today, Train with This Week + Log, Nutrition, Plan with Year + Progress, Settings) plus Login UI, following `WEBSITE_STRUCTURE.md`. Every element listed there must exist and carry its `data-ui` ID.
- Create the **demo dataset** (`WEBSITE_PLAN.md` section 7.7) as a generator that is never written to a database.
- Build the headline engine, recovery bands, trend weight/pace, weekly volume, calibration estimate, 1RM estimate and plan model in `src/lib/` with **Vitest unit tests**. Numbers shown must be computed from data, never hardcoded in JSX.
- Use the dataviz skill before writing any chart or choosing chart colors.
- Background photo per `WEBSITE_PLAN.md` section 5.8, or a tasteful gradient placeholder (tell me where to drop the photo).
- Home Screen shortcut support (manifest, apple-touch-icon, `viewport-fit=cover`, safe-area insets, per-theme `theme-color`).
- **Polish:** run `/impeccable critique` and `/impeccable audit` per page and fix P0/P1 findings; keep the Impeccable design hook on.
- **Show me:** capture Playwright screenshots of every page and sub-tab in all 4 themes at iPhone 390x844 and Mac 1440x900, saved to `screenshots/`. Review them yourself first and fix anything off. Then give me a short list of what to look at.

### Phase 1 — Real data (only after I approve the look)
- Drizzle + Turso, schema from `WEBSITE_PLAN.md` section 8, migrations and seed.
- Single-password login (`WEBSITE_PLAN.md` section 10): hash in the database seeded from env, change password in Settings, signed cookie, DB-backed rate limiting, request guard on all routes except `/login`, security headers, noindex.
- Real CRUD for weights, measurements, steps, recovery days (Whoop numbers typed in), meals, saved foods, nutrition days, workouts/sets, templates, settings, check-ins, export/import, demo-mode toggle (switches data source only).
- Deploy to Vercel; give me exact steps for Turso, environment variables, and saving the site to my iPhone Home Screen.
- **End your Phase 1 report with:** "Review and update the starter Upper/Lower exercises and your own numbers (Train -> This Week -> Edit template, and Settings)." Also remind me that I need a Whoop developer app (developer.whoop.com) before Phase 2.

### Phase 2 — Whoop live (only when I ask)
Whoop developer API with OAuth 2.0 authorization-code flow. Scopes: `read:recovery`, `read:sleep`, `read:cycles`, `read:workout`, `read:profile`, plus `offline`. Server-side encrypted token storage, sync job, enable "Connect Whoop". Verify endpoints and field names against developer.whoop.com before coding; tell me which workout fields are available.

### Phase 3 — Widget (only when I ask)
`GET /api/widget` with a revocable read-only token, plus a Scriptable script for iPhone Home Screen and Lock Screen widgets (verify Scriptable's current widget support first).

### Phase 4 — Optional (only when I ask)
USDA FoodData Central search through a server-side proxy, progress photos, check-in report.

## Hard rules
- **Never invent facts or numbers about me.** Anything not in the plan files is a labeled placeholder. Demo data is labeled as demo everywhere.
- Units: pounds, miles, inches. No kg/km anywhere.
- No secrets in source or client code. `.env.local` (git-ignored) + `.env.example`.
- Glass: `backdrop-filter` on only a few key surfaces; solid fallbacks; never animate blur; WCAG AA text contrast in every theme.
- Motion: micro only (<= 150 ms transitions; one-time ring/number animations <= 600 ms); respect `prefers-reduced-motion`. No animation libraries.
- Every interactive element has hover, focus-visible, active and disabled states; every data surface has a skeleton and an empty state; form errors are inline.
- Tabular figures. Touch targets >= 44 px. Semantic HTML. Charts have a text summary.
- Health data is sensitive: no analytics or trackers, no third-party scripts, fonts self-hosted, never log health values.
- No medical claims. Training and nutrition numbers come only from my plan files and my own settings.
- Keep `WEBSITE_STRUCTURE.md` up to date in the same change as any page/component/button/ID/route change. Keep `WEBSITE_PLAN.md` in sync and tell me when a decision changes.
- Small, reviewable commits. Keep `CLAUDE.md` current.

## Quality bar before you tell me a phase is done
- `npm run build`, type-check, lint and unit tests pass; no browser console errors or warnings.
- Playwright smoke test visits every route and clicks every button in `WEBSITE_STRUCTURE.md` (stubs allowed in Phase 0, but no dead clicks without an explanatory toast).
- No hardcoded colors/hex values in components (grep to prove it); `npx impeccable detect src/` clean or explained.
- Lighthouse (mobile) performance >= 90 and accessibility >= 95 on Today.
- Screenshots reviewed in all 4 themes x 2 viewports.
- Report: what you built, what you tested (and how), what you could not verify, and the exact commands to run it.

## Anti-patterns to avoid
Purple gradients on light backgrounds; identical fade-up on every element; a uniform grid of equal icon-title-body cards; gradient-filled headings; font sizes outside the type scale; generic "Get started" buttons; glow on more than one element per view; stock-photo hero overlays; Lorem ipsum; dead buttons.

## Begin
Start with Step 0 now.
