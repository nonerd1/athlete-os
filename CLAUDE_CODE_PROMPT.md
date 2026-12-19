# Prompt for Claude Code (paste everything below the line)

How to use: create a new empty folder, put these files in it (`ATHLETE_OS_PLAN.md`, `WEBSITE_PLAN.md`, `WEBSITE_STRUCTURE.md`, and the `reference/` images), open Claude Code in that folder, then paste the prompt below. Optional but helpful: add your background photo as `public/backgrounds/user.jpg`.

---

You are building **Athlete OS**, a private personal web app for one user (me), to run my 2027 strength-and-lean-physique plan. Treat this like a senior designer and senior engineer building a polished product, not a template.

## Step 0 — Read before you write any code
1. Read, in this order: `ATHLETE_OS_PLAN.md` (my training plan and numbers), `WEBSITE_PLAN.md` (product, design, architecture, phases), `WEBSITE_STRUCTURE.md` (every page, component, button and API route, with `data-ui` IDs).
2. Look at the images in `reference/`. They are screenshots from a reel of a triathlon "Athlete Operating System" dashboard. I want the same **feel** (big plain-language headline per page, frosted-glass cards, moody background, calm premium look, theme switcher). Do **not** copy its triathlon content or any text verbatim; my content is strength/physique (see the plan files). Do not reproduce any logo or brand marks (Garmin, Apple Health, etc.).
3. If a design skill is available (for example a frontend-design skill), load it and use it. The plan uses its **Dark Analytical** direction as the base with four theme token-swaps.
4. Then reply with: (a) a 10-line summary of what you understood, (b) any **blocking** questions (only things that genuinely stop you; everything in `WEBSITE_PLAN.md` section 3 is already confirmed unless marked OPEN), (c) your proposed stack confirmation. Wait for my reply only if you have blocking questions; otherwise continue.

## What to build, in phases (stop and show me after each phase)

### Phase 0 — Design lock (demo data only, no database yet)
- Create the Next.js (App Router) + TypeScript + Tailwind + shadcn/ui + Lucide + Recharts project as described in `WEBSITE_PLAN.md` section 4. If you want a different stack, state why first.
- Implement the **design tokens** and the **four themes** (Glass, Calm, Editorial, Night) exactly as specified in `WEBSITE_PLAN.md` section 5. All components use tokens only; zero hardcoded colors, fonts or spacing in components.
- Build the app shell: sidebar (Mac), bottom tab bar (iPhone), header with theme switcher and demo pill, floating "+" button and the Quick-add sheet/dialog (all forms render and validate; saving can write to in-memory demo state).
- Build all five pages (Recovery, Nutrition, Plan with its four sub-tabs, Sources, Settings) plus Login UI, following `WEBSITE_STRUCTURE.md`. Every element listed there must exist and carry its `data-ui` ID.
- Create the **demo dataset** (`WEBSITE_PLAN.md` section 7.7): anchored to Tue Mar 9, 2027, ~68 days of realistic, slightly imperfect data (weight 180 → ~175.8, a missed-logging day, one bad-sleep day, a PR), with a "Demo data" pill visible everywhere.
- Build the headline engine, readiness formula, calibration estimate and plan model in `src/lib/` with **unit tests** (Vitest). Numbers shown must be computed from the data, never hardcoded in JSX.
- Use my background photo from `public/backgrounds/user.jpg` if present (optimize to AVIF/WebP, max ~2000 px, add a contrast overlay); otherwise use a tasteful gradient placeholder and tell me where to drop the photo.
- Make it a **PWA** (manifest, apple-touch-icon, `viewport-fit=cover`, safe-area insets, per-theme `theme-color`).
- **Show me:** run the dev server and capture Playwright screenshots of every page in all 4 themes at iPhone 390x844 and Mac 1440x900 (40 images, saved to `screenshots/`). Review them yourself first and fix anything that looks off (clipped text, low contrast, overlapping, janky spacing). Then give me a short list of what to look at.

### Phase 1 — Real data (only after I approve the look)
- Add Drizzle + the chosen hosted database (Turso or Neon), schema from `WEBSITE_PLAN.md` section 8 (every row has `is_demo`), migrations and seed.
- Implement single-password login (hash in env var, signed httpOnly Secure SameSite=Lax cookie, rate limiting), middleware protecting all routes except `/login`, security headers, noindex.
- Real CRUD for weights, measurements, steps, recovery days (Whoop numbers typed by hand), meals, saved foods, workouts/sets, plus settings, check-ins, export/import, demo-mode toggle (turning it off removes only demo rows).
- Deploy (Vercel or equivalent), give me exact steps for environment variables and installing to my iPhone Home Screen.
- **When Phase 1 is done, end your report with a clear reminder:** "Review and update the starter Upper/Lower exercises and your own numbers (Plan -> This Week -> Edit template, and Settings)." Also remind me that I need a Whoop developer app (developer.whoop.com) before Phase 2.

### Phase 2 — Whoop live (later, only when I ask)
Whoop developer API v2 with OAuth 2.0 authorization-code flow. Scopes: `read:recovery`, `read:sleep`, `read:cycles`, `read:workout`, `read:profile`, plus `offline` for refresh tokens. Server-side token storage (encrypted), sync job, enable the "Connect Whoop" button. Show Whoop's **Recovery** score next to our own **Readiness** score (they are different numbers; ask me whether Recovery should become the headline). Verify endpoints against the official docs at developer.whoop.com before coding; do not guess field names.

### Phase 3 — Optional (only when I ask)
USDA FoodData Central search through a server-side proxy (the API key must never reach the browser), progress photos, check-in report, offline mode.

## Hard rules
- **Never invent facts or numbers about me.** Anything not in the plan files is a clearly labeled placeholder. Demo data must be labeled as demo everywhere it appears.
- Units: pounds, miles, inches. No kg/km anywhere.
- No secrets in source or client code. Use `.env.local` (git-ignored) and provide `.env.example`.
- Glass effect: `backdrop-filter` on only a few key surfaces; solid fallbacks for `@supports not (backdrop-filter)` and `prefers-reduced-transparency`; never animate blur; guarantee WCAG AA text contrast in every theme over the brightest part of my photo.
- Motion: micro only (<=150 ms transitions; one-time ring/number animations <=600 ms); respect `prefers-reduced-motion`.
- Every interactive element has hover, focus-visible, active and disabled states; every data surface has a skeleton and a designed empty state; form errors are inline.
- Numbers use tabular figures. Touch targets >= 44 px. Semantic HTML. Charts have a text summary for screen readers.
- Health data is sensitive: no analytics or trackers, no third-party scripts except fonts, never log health values.
- No medical claims. The app tracks and displays; it does not diagnose or prescribe. Training and nutrition numbers come only from my plan files and from my own settings.
- Keep `WEBSITE_STRUCTURE.md` **up to date in the same change** whenever you add, rename, move or delete a page, component, button, ID or route. Keep `WEBSITE_PLAN.md` decisions in sync if you change one (and tell me).
- Small, reviewable commits with clear messages. Keep a `CLAUDE.md` in the repo root summarizing: the three planning files, the `data-ui` convention, the theme architecture, how to run tests/screenshots, and these hard rules.

## Quality bar and self-check before you tell me a phase is done
- `npm run build`, type-check, lint and unit tests all pass; no console errors or warnings in the browser.
- Playwright smoke test visits every route and clicks every button listed in `WEBSITE_STRUCTURE.md` (stubs allowed in Phase 0 but nothing may be a dead click without an explanatory toast).
- No hardcoded colors/hex values in components (grep to prove it).
- Lighthouse (mobile profile) performance >= 90 and accessibility >= 95 on Recovery.
- Screenshots reviewed: all 4 themes x 2 viewports x 5 pages look intentional and consistent.
- Report back with: what you built, what you tested (and how), what you could not verify, and the exact commands to run it.

## Anti-patterns to avoid (these make it look AI-generated)
Purple gradients on light backgrounds; identical fade-up on every element; a uniform grid of equal cards with icon-title-body; every heading gradient-filled; arbitrary font sizes outside the type scale; generic "Get started" style buttons; glow on more than one element per view; stock-photo hero overlays; Lorem ipsum; dead buttons.

## Begin
Start with Step 0 now.
