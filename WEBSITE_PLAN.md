# Athlete OS — Website Plan

Companion files: `ATHLETE_OS_PLAN.md` (the training plan and numbers), `WEBSITE_STRUCTURE.md` (page/component/button map), `CLAUDE_CODE_PROMPT.md` (the build prompt), `ATHLETE_OS_DESIGN_TOOLS.md` (design tools), `DESIGN.md` (visual system, written in Phase 0).
Status: **READY TO BUILD**. Review round 2 completed Dec 19, 2026 (see section 14 for what changed).

---

## 1. What we are building

A private, personal **website** called **Athlete OS** that turns the owner's 2027 strength-and-lean-physique plan into a daily dashboard. It is modeled on a reference reel (screenshots in `reference/`): a calm, premium "operating system" feel with big plain-language headlines, frosted-glass cards, a moody background and switchable themes.

The reel is a triathlon dashboard. Here every triathlon element is replaced by a strength/physique equivalent:

| Reel (triathlon) | Athlete OS (strength + lean) |
|---|---|
| Readiness ring, HRV, sleep | **Whoop Recovery %** ring, HRV, sleep, resting HR |
| Weekly volume (hours) | Weekly training volume (sets) |
| Latest run + map | Latest lifting session summary (no map) |
| Race-day countdown | Countdown to the **June 30, 2027 beach-season check-in** |
| Race plan timeline | **12-month plan** timeline with quarterly check-ins |
| Week schedule (swim/bike/run/lift) | Upper/Lower weekly schedule with set targets |
| Training zones | Lift baselines (true 1RM) and targets |
| Nutrition ring + food log | Same: calories ring, macros, food log, protein target |
| Wearables "7 sources, one view" | **Dropped as a page**; a small "Data" section in Settings shows sources and logging coverage |
| Brain / knowledge graph | **Dropped** |
| Ask coach | **Dropped** |

## 2. Decisions (do not re-ask)

| Topic | Decision |
|---|---|
| User | One person (the owner). No sign-ups, no sharing. |
| Product type | **A website only. No native app.** |
| Devices | Used in a browser on the **Mac** (wide) and the **iPhone** (narrow, Safari). Must look and work well on both. Can be saved to the iPhone Home Screen as a website shortcut (web manifest + icon). |
| Widget | **iPhone Home Screen + Lock Screen widget, later phase (P3).** A website cannot make a widget on its own; the widget is a small script in the free **Scriptable** app that reads `GET /api/widget`. The website is built now so that summary is easy to expose. |
| Hosting | Online, private (behind a login), **Vercel**. |
| Database | **Turso** (libSQL/SQLite) via Drizzle. The owner creates the Turso account in Phase 1. |
| Login | **Single password**, changeable in Settings (hash stored in the database; see section 10). |
| Stack | Next.js + TypeScript + Tailwind + shadcn/ui (section 4). |
| Navigation | **Today · Train · Nutrition · Plan** as tabs (bottom tab bar on iPhone, left sidebar on Mac) + **Settings** (gear in header on iPhone, sidebar item on Mac). |
| Themes | Four: **Glass, Calm, Editorial, Night**. |
| Units | **Pounds (lb), miles (mi), inches (in).** |
| Background | **The owner's own photo.** Until supplied, a gradient placeholder. |
| Data | Start with **demo data**, kept **separate** from real data; switch to real, hand-entered data once styling is final. |
| Recovery number | **Whoop Recovery %** is the headline number, typed in by hand until Phase 2. No home-made readiness formula. |
| Whoop | Typed in by hand in Phase 1; live sync in Phase 2. |
| Steps | Typed in by hand (permanent). |
| Weight / body fat | From the owner's smart scale, **typed in by hand**. |
| Workouts | Recorded in the Whoop app during the session; **entered into the website afterwards**. The website log is an after-the-fact record, not a live tracker (no timers, no rest timer, no "start session"). |
| Lift tests | **True 1RM** for bench, squat, deadlift, overhead press in weeks 1-2; re-tested at check-ins. |
| Food | Manual quick-log. USDA search is a later phase. |
| Design tools | **Impeccable** (build, critique, audit, polish) + the **dataviz** skill for charts. **Do not use the `frontend-design` / `frontend-design-ultimate` skill.** See `ATHLETE_OS_DESIGN_TOOLS.md`. |
| Animation | Small micro-interactions only. No animation libraries (no Magic UI, GSAP, Lenis). |

## 3. Assumptions (CONFIRMED by the owner Dec 18-19, 2026 unless marked OPEN)

1. CONFIRMED: App name is "Athlete OS".
2. CONFIRMED: Plan starts **Fri Jan 1, 2027**. Jan 1-3 are kickoff days (baseline measurements). Weeks start Monday; **Week 1 = Mon Jan 4, 2027**.
3. CONFIRMED: Workout logging lives in the **Train** tab and is filled in after the session.
4. CONFIRMED: The starter Upper/Lower exercise template in section 7.2 is a placeholder the owner will edit. It is not personalized coaching. **REMINDER: once the website is done, remind the owner to review and update the starter exercises (and the owner's own numbers).**
5. CONFIRMED: The headline recovery number is **Whoop Recovery %**, shown with Whoop's color bands (green 67-100, yellow 34-66, red 0-33). Our own readiness formula is dropped.
6. CONFIRMED: Demo mode uses a **fixed demo date, Tue Mar 9, 2027** (week 10).
7. OPEN: Exact calorie and fat/carb targets. They are calibrated from logs after 2-3 weeks (calibration card, section 7.3). Demo uses placeholders.
8. TO VERIFY before Phase 2: which workout fields the Whoop API returns (believed: strain/heart-rate summary, not sets and reps — so sets and reps likely stay hand-entered).
9. TO VERIFY before Phase 3: Scriptable's Lock Screen widget support and size limits.

## 4. Technical architecture

**Stack (Claude Code may deviate only with a stated reason):**

- **Next.js (App Router, current stable) + TypeScript** — UI, routes and API route handlers in one project. (Recent Next.js versions call the request guard `proxy.ts` instead of `middleware.ts`; use whatever the installed version uses.)
- **Tailwind CSS (v4, CSS-first)** wired to CSS-variable design tokens (section 5). Themes switch by `data-theme` on `<html>`. shadcn's own variables (`--background`, `--primary`, ...) are mapped onto our tokens.
- **shadcn/ui + Radix** for accessible primitives (Dialog/Sheet, Tabs, Select, Switch, Tooltip, Progress, Skeleton).
- **Lucide** icons (16 / 20 / 24 px only).
- **Recharts** for charts (colors from `--chart-*` tokens, never the accent). Charts load lazily to keep first-load JS small.
- **Drizzle ORM + Turso** (libSQL). Local development uses a local SQLite file.
- **Auth:** single password, hash stored in the database (seeded from an env var on first run), signed `httpOnly`, `Secure`, `SameSite=Lax` session cookie lasting ~90 days (the iPhone Home Screen shortcut keeps its own login). Login rate-limiting stored in the database (serverless functions keep no memory between requests).
- **Hosting:** Vercel. HTTPS only.
- **Home Screen shortcut:** web manifest, apple-touch-icon, `viewport-fit=cover`, safe-area insets, `theme-color` per theme. No offline mode in v1.
- **Fonts:** self-hosted through `next/font` (no requests to Google from the browser), `display: swap`.
- **Testing:** Vitest (logic) + Playwright (smoke tests and screenshots at iPhone 390x844 and Mac 1440x900 for every theme).

**Secrets rule:** no keys, passwords or tokens in source or client code. Use `.env.local` (git-ignored) and Vercel's environment settings. Provide `.env.example`.

### Phase map

| Phase | Scope |
|---|---|
| **P0 Design lock** | App shell, tokens, `DESIGN.md`, 4 themes, all pages with **demo data only**, quick-add sheet UI. Owner reviews the look. No database. |
| **P1 Real data** | Login, database, real CRUD for every log (weight, waist, BF, steps, Whoop-by-hand, meals, workouts), settings, demo-mode toggle, export/import, deploy. |
| **P2 Whoop live** | Whoop OAuth + sync (recovery, sleep, cycle/strain, workouts, body). |
| **P3 Widget** | `GET /api/widget` with a read-only token + a Scriptable script for iPhone Home Screen and Lock Screen widgets. |
| **P4 Nice-to-haves** | USDA food search (server-proxied key), progress photos, check-in report generator. |

## 5. Design system

### 5.1 Direction
Our own direction, written down in `DESIGN.md` in Phase 0 (do **not** take it from the `frontend-design` skill). A precision tool for one person: glass panels, a bento card grid, one plain-language headline per page, micro-only motion with CSS transitions. The four themes are **token swaps on one structure** (colors, radii, fonts, background treatment), not four separate sites.

- **Narrative arc (every page):** orientation → clarity → confidence. The big headline tells you the one thing that matters today; cards give the proof.
- **The one memorable element:** the **plain-language headline** ("Recovery is strong. Whoop recovery is 78%.") with a large ring beside it that fills once on load.
- **Motion:** micro only. Transitions <= 150 ms, ease-out. Ring fills and number count-ups under 600 ms, once on load. Honor `prefers-reduced-motion`.
- **Mobile and desktop are both first-class.** Design each card for 390 px first, then let it expand on the Mac.

### 5.2 Tokens (all components must use these; no hardcoded colors/spacing)
`--color-*`, `--space-*` (4 px grid), `--text-*`, `--radius-*`, `--shadow-*`/`--glow-*`, plus dashboard semantics:
`--color-positive/negative/warning` (+ `-subtle`), `--recovery-green/yellow/red` and `--chart-1..6`.
Theme-specific variables live under `[data-theme="glass|calm|editorial|night"]`. Light themes (Calm, Editorial) get their own chart palette.

### 5.3 The four themes

| Theme | Feel | Surface treatment | Display font | Body / data font | Background |
|---|---|---|---|---|---|
| **Glass** (default) | Moody, premium, like the reel | Frosted glass on the headline panel, nav and sheets; other cards semi-opaque slate; 1 px light borders; glow on the recovery ring only | Archivo (wide) | Archivo, tabular numerals | Owner's photo + dark overlay |
| **Calm** | Soft, light, relaxed | Light warm cards, subtle shadows, rounded (radius-2xl) | Figtree | Figtree, tabular numerals | Soft pale sage-to-sand gradient, no photo |
| **Editorial** | Magazine, refined | Warm off-white page, **no glass**, 1 px rules, generous whitespace, small-caps labels | Bodoni Moda | Libre Franklin, tabular numerals | Plain warm paper tone |
| **Night** | Near-black, OLED-friendly, minimal | Flat dark surfaces, thin borders, no blur at all | Red Hat Display | Red Hat Text, tabular numerals | Solid black-ish, no photo |

Theme switch: segmented control in the header (Mac) and in Settings (both). Persist in the database setting + `localStorage` fallback. Default: Glass.

### 5.4 Glass rules (performance and accessibility)
- `backdrop-filter` on **only a few key surfaces** per view (headline card, nav bar, sheets). Other cards use a semi-opaque solid fill.
- Text keeps **WCAG AA contrast** over any background, guaranteed by an overlay layer; tested against the brightest region of the owner's photo.
- Solid fallbacks: `@supports not (backdrop-filter: blur(1px))` and `@media (prefers-reduced-transparency: reduce)`.
- Never animate `backdrop-filter`.

### 5.5 Typography (five roles)
Display (headline), Heading, Subheading, Body, Label/Caps. Labels are uppercase with 0.08–0.14em tracking; nothing else is uppercase. Numbers use tabular figures.

### 5.6 Layout
- **Mac (>= 1024 px):** left sidebar (~240 px: Today, Train, Nutrition, Plan, then Settings), content max-width ~1280 px, 12-column bento grid.
- **Tablet (768–1023):** sidebar collapses to icons.
- **iPhone (< 768):** bottom tab bar (Today, Train, Nutrition, Plan) + gear icon in the header for Settings; KPI row becomes a 2-column grid; charts simplify; tables scroll horizontally inside their card; safe-area insets; minimum 44 px tap targets.
- **Quick-add:** floating "+" button (above the tab bar on iPhone, bottom-right on Mac) opens a bottom sheet (iPhone) / dialog (Mac).

### 5.7 States (required for every data surface)
Hover, focus-visible, active, disabled for every control; skeleton loaders; designed empty states; inline form errors. Empty-state copy is encouraging and says what to do next.

### 5.8 Background photo
Owner supplies the original (landscape, ideally ~4000 px wide, JPG). It is resized to ~2880 px wide (sharp on a Retina Mac), with a portrait crop for iPhone, compressed to AVIF/WebP. Darker photos with a calm area work best.

## 6. Pages (full detail in WEBSITE_STRUCTURE.md)

1. **Login** `/login`
2. **Today** `/` (home)
3. **Train** `/train` (sub-tabs: This Week · Log)
4. **Nutrition** `/nutrition`
5. **Plan** `/plan` (sub-tabs: Year · Progress)
6. **Settings** `/settings` (includes the Data section: sources + coverage, export/import)

## 7. Feature specs

### 7.1 Today (home)
**Headline engine** (rule-based; one sentence + one subline), driven by today's Whoop Recovery %:
- 67–100 (green): "Recovery is strong. Whoop recovery is {n}%."
- 34–66 (yellow): "Recovery is on track. Whoop recovery is {n}%."
- 0–33 (red): "Recovery is low. Whoop recovery is {n}%."
- No number today: "No Whoop numbers yet today." with a "Log today's Whoop numbers" button.
- Subline: "HRV {x} ms vs your {y} ms average · {h}h {m}m sleep · {today's session or 'Rest day'}". The HRV comparison uses the trailing 30-day median of logged days; hidden until 7 days exist.

**Cards:** Recovery ring (Whoop %, colored by band), Today's session (from the template, with "Log this workout"), HRV (value + delta + 14-day sparkline), Resting HR, Sleep (hours + 7-day bars), Strain, Weekly volume (sets logged vs sets planned up to today → on track / behind), Latest session (name, date, top set, total sets), Steps (today + 7-day bars), Countdown ("113 days to the June 30 check-in"), Body snapshot (7-day trend weight, weekly rate vs the 0.4–0.5 lb/week target, waist, BF), **Last week summary** (trend change, protein days hit, sessions done vs planned).

### 7.2 Train
**This Week tab:** Mon–Sun columns, today highlighted. Starter template (ASSUMPTION, editable):
- Mon **Upper A**: bench press · barbell/cable row · overhead press · lat pulldown · lateral raise · triceps pushdown · biceps curl
- Tue **Lower A**: squat · Romanian deadlift · leg press · leg curl · standing calf raise · plank
- Wed rest + steps goal
- Thu **Upper B**: incline dumbbell press · pull-up/assisted pull-up · dumbbell shoulder press · seated row · face pull · curl · triceps extension
- Fri **Lower B**: deadlift (or trap-bar) · split squat · hip thrust · leg extension · calf raise · abdominal work
- Sat/Sun rest (optional walk or light activity)
Rep range 6–12, finish sets with 1–3 reps in reserve; progress by double progression (add reps, then add weight). Sessions 60–90 min. Each day card has "Log this workout".

**Log tab (after-the-fact entry):** "Log a workout" form: date (defaults to today), template, then each exercise pre-filled with **last time's sets** to edit; weight (lb) x reps per set, RIR optional, add/remove sets, optional duration, Whoop strain and notes. Save → updates weekly volume and lift charts. Below: history list (tap to view/edit/delete). A "1RM test" entry type records a true max per lift.

### 7.3 Nutrition
- **Headline:** "Protein hit. 162 of 160 g." / "Protein is behind. 98 of 160 g." / "Calories on target."
- **Date nav** (prev / today / next).
- **Daily ring** (kcal consumed vs target) with protein, carbs, fat bars.
- **Food log** by meal (Breakfast, Lunch, Dinner, Snacks). Each entry: name, kcal, protein, carbs, fat. Tap to edit/delete. **"Day fully logged" checkmark.**
- **Quick log:** name, kcal, P/C/F, plus "Recent foods" chips and "Save as favorite".
- **Targets card:** calories, protein 160 g (default), fat floor, carbs = remainder. Editable.
- **Calibration card (Q1):** after >= 14 **fully logged** days with weight, estimate maintenance = average intake − (trend weight change in lb x 3,500 ÷ days). Trend weight = 7-day moving average. Show estimate, suggested target (maintenance − ~250 kcal), "Apply to targets". Labeled as an estimate.
- **Protein days** mini chart.

### 7.4 Plan
**Year tab:** horizontal 12-month timeline in 4 quarters (Q1 Learn & calibrate · Q2 Beach-season push · Q3 Finish the lean-out · Q4 Lean gain), a "NOW" marker, highlighted **June 30 deadline**, phase cards, and **check-in cards** for Mar 31 / Jun 30 / Sep 30 / Dec 31 (target vs actual for weight, body fat, waist, key lifts; status upcoming / due / done; "Record check-in" enabled from 7 days before the date). Glide-path chart.

Illustrative glide path (recomputed at each check-in):

| Date | Weight (lb) | Body fat | Lean mass (lb) |
|---|---|---|---|
| Jan 1 | 180 | ~24% (to re-measure) | ~137 |
| Mar 31 | ~174 | ~20% | ~139 |
| Jun 30 | ~168 | ~15-16% | ~141.5 |
| Sep 30 | ~165 | ~14% | ~142.5 |
| Dec 31 | ~170 | mid-teens | ~144.5 |

**Progress tab:** weight chart (daily dots + 7-day trend line + planned glide path), waist chart, body-fat chart (one series per measuring method), lift charts (true 1RM tests as markers + estimated 1RM from logged sets, Epley), baseline card (weeks 1–2 1RM results).

### 7.5 Settings
Theme · Plan start date · Targets (calories, protein, fat floor) · Goals (weights, waist, check-in dates) · Units (lb/mi/in, read-only) · **Data** (sources: Whoop = "Manual entry" with a disabled "Connect Whoop — coming in Phase 2" button, Steps = manual, Smart scale = manual; 90-day coverage bars per metric; Export JSON + CSV; Import JSON) · Demo mode toggle (with confirm) · Change password · Sign out.

### 7.6 Quick-add sheet
Tabs: **Meal · Weight · Waist/BF · Steps · Whoop day · Workout**. Short forms with defaults (today's date, last values pre-filled), inline validation, success toast. Whoop day fields: Recovery %, HRV ms, resting HR, sleep h:mm, strain. Workout opens the Train → Log form.

### 7.7 Demo mode
A generated dataset anchored to **Tue Mar 9, 2027**: ~68 days of weight (180 → ~175.8 with natural noise), Whoop recovery/HRV/RHR/sleep/strain, steps, three weeks of meals, ~30 logged sessions, 1RM tests in weeks 1–2, Q1 check-in "upcoming". Realistic and slightly imperfect (missed days, a bad-sleep day, a red recovery day, a PR). A "Demo data" pill shows on every screen while on.
Demo data is **never written to the database**: it comes from the generator in `src/data/demo/`. Switching demo mode only switches the data source. Edits made in demo mode stay in memory and vanish on reload (a toast says so). Real data is never touched by demo mode.

## 8. Data model (Drizzle; Turso/SQLite)

- `settings` (key, value) — theme, start date, targets, goals, demo flag
- `auth` (id, password_hash, updated_at) · `login_attempts` (id, ip_hash, at) · `sessions` optional if stateless cookies are not used
- `phases` (id, name, start, end, focus) · `checkpoints` (id, date, target_weight, target_bf, target_waist, notes, status, actual_json)
- `weights` (date PK, lb, source) · `measurements` (date, waist_in, bf_pct, method)
- `recovery_days` (date PK, whoop_recovery_pct, hrv_ms, rhr_bpm, sleep_minutes, strain, source)
- `steps` (date PK, steps, source)
- `meals` (id, date, time, meal_type, name, kcal, protein_g, carbs_g, fat_g) · `saved_foods` (id, name, kcal, p, c, f) · `nutrition_days` (date PK, fully_logged)
- `exercises` (id, name, muscle_group) · `templates` (id, name, weekday) · `template_exercises` (template_id, exercise_id, order, sets, rep_low, rep_high)
- `workouts` (id, date, template_id, kind [session | 1rm_test], duration_min, strain, notes) · `sets` (id, workout_id, exercise_id, set_no, weight_lb, reps, rir nullable)
- `source_status` (name, status, last_sync, details_json)
- (P3) `api_tokens` (id, name, token_hash, scope, created_at)
- Dates are stored as local calendar dates in the owner's time zone (setting). Sleep counts on the day you wake up.

## 9. API (all behind the session cookie unless noted)
`POST /api/auth/login` · `POST /api/auth/logout` · `PUT /api/auth/password` · `GET/PUT /api/settings` · `GET/POST/PUT/DELETE /api/{weights,measurements,recovery,steps,meals,saved-foods,nutrition-days,workouts,templates}` · `GET /api/summary?date=` · `POST /api/demo/enable|disable` · `GET /api/export` · `POST /api/import` · (P2) `GET /api/whoop/connect` · `GET /api/whoop/callback` · `POST /api/whoop/sync` · (P3) `GET /api/widget` (read-only token, not the cookie).

## 10. Security and privacy
Single owner; health data is sensitive.
- Password: initial hash from env var `APP_PASSWORD_HASH` seeds the `auth` table on first run; after a change in Settings the database hash is used. `SESSION_SECRET` signs the cookie.
- Signed httpOnly Secure SameSite=Lax cookie; login rate-limiting in the database; HTTPS only.
- No analytics/trackers; no third-party scripts; fonts self-hosted.
- Security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`); never log health values; `robots` noindex.
- Backups via the export button. Whoop tokens (P2) stored server-side and encrypted. Widget token (P3) is read-only and revocable.

## 11. Accessibility and performance targets
WCAG AA contrast in all four themes; full keyboard navigation; visible focus rings; semantic HTML; charts have text summaries; reduced-motion and reduced-transparency respected; Lighthouse mobile performance >= 90 and accessibility >= 95 on Today; first load under ~200 KB JS gzipped where practical; background photo optimized.

## 12. Definition of done (per phase)
P0: all pages render in all four themes at iPhone and Mac sizes with demo data, screenshots reviewed by the owner, no console errors, no hardcoded colors, Impeccable `critique` + `audit` run with P0/P1 findings fixed, every button in `WEBSITE_STRUCTURE.md` exists and is wired to a stub or real action.
P1: data persists across devices, login and password change work, every quick-add saves and updates the dashboard, demo mode toggles cleanly, export/import round-trips, deployed and saved to the iPhone Home Screen.

## 13. Out of scope
Native app, AI coach/chat, multi-user, social sharing, Apple Health/Google Fit integrations, automatic steps, Brain/knowledge graph, live workout tracking (timers, rest timer).

## 14. Change log
- **Dec 19, 2026 (review round 2):** website only (no app); widget moved to P3 via Scriptable; Whoop Recovery % replaces the home-made readiness formula; navigation is Today · Train · Nutrition · Plan + Settings; Sources page folded into Settings → Data; demo data separated from real data (no `is_demo` columns); workout log is after-the-fact; true 1RM tests; "day fully logged" + trend weight for calibration; weight pace and last-week summary cards; password hash moved to the database; DB-backed rate limiting; self-hosted fonts; design tools = Impeccable + dataviz (no frontend-design skill); old P3 extras renumbered to P4.
- **Dec 19, 2026 (Phase 0 build):** fonts changed at the owner's request (no Geist / Plus Jakarta Sans): Archivo (Glass), Figtree (Calm), Bodoni Moda + Libre Franklin (Editorial), Red Hat Display + Red Hat Text (Night), all self-hosted; no monospace font (tabular numerals instead). shadcn components written by hand on Radix (ui.shadcn.com is not reachable from the build machine). Phase 0 runs on an in-memory client store (`lib/store.tsx`); demo off shows an empty dataset dated today. Export JSON/CSV works from the browser already; import checks the file but saves from Phase 1. Labels no longer sit above headings (Impeccable craft floor): card titles come first, their date or phase underneath.
