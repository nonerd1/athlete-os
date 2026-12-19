# Athlete OS — Website Plan

Companion files: `ATHLETE_OS_PLAN.md` (the training plan and numbers), `WEBSITE_STRUCTURE.md` (page/component/button map), `CLAUDE_CODE_PROMPT.md` (the build prompt).
Status: **READY TO BUILD** (decisions below are agreed unless marked ASSUMPTION or OPEN).

---

## 1. What we are building

A private, personal web app called **Athlete OS** that turns the owner's 2027 strength-and-lean-physique plan into a daily dashboard. It is modeled on a reference reel (screenshots in `reference/`): a calm, premium "operating system" feel with big plain-language headlines, frosted-glass cards, a moody background and switchable themes.

The reel is a triathlon dashboard. Here every triathlon element is replaced by a strength/physique equivalent:

| Reel (triathlon) | Athlete OS (strength + lean) |
|---|---|
| Readiness ring, HRV, sleep | Readiness ring, HRV, sleep, resting HR (same idea) |
| Weekly volume (hours) | Weekly training volume (sets / tonnage) |
| Latest run + map | Latest lifting session summary (no map) |
| Race-day countdown | Countdown to the **June 30, 2027 beach-season check-in** |
| Race plan timeline | **12-month plan** timeline with quarterly check-ins |
| Week schedule (swim/bike/run/lift) | Upper/Lower weekly schedule with set targets |
| Training zones | Lift baselines and targets |
| Nutrition ring + food log | Same: calories ring, macros, food log, protein target |
| Wearables "7 sources, one view" | Sources view: Whoop, steps, manual entry |
| Brain / knowledge graph | **Dropped** |
| Ask coach | **Dropped for v1** |

## 2. Decisions already made (do not re-ask)

| Topic | Decision |
|---|---|
| User | One person (the owner). No sign-ups, no sharing. |
| Platforms | Mac laptop (wide) + iPhone (narrow). Must feel native on both. Installable as a PWA ("Add to Home Screen"). |
| Home Screen widget | **Out of scope.** Website only. |
| Hosting | Online, private (behind a login) so both devices work anywhere. |
| Login | **Single password.** (See security notes.) |
| Stack | **React app with a small backend** (see section 4). |
| Navigation | Tabs: **bottom tab bar on iPhone, left sidebar on Mac.** |
| Themes | Four: **Glass, Calm, Editorial, Night.** |
| Units | **Pounds (lb), miles (mi), inches (in).** |
| Background | **The owner's own photo.** Until supplied, use a gradient placeholder. |
| Data | Start with **dummy (demo) data**; switch to real, hand-entered data once styling is final. |
| Whoop | **Phase 2.** Phase 1 = type Whoop numbers in by hand. |
| Steps | **Typed by hand (confirmed)** (Google Fit is being retired and the owner uses an iPhone). |
| Food | Manual quick-log. USDA search is a later phase. |
| Ask coach | **Skipped.** No AI chat in v1. |
| Views | Recovery (home), Nutrition, Plan, Sources, Settings. |

## 3. Assumptions (all CONFIRMED by the owner on Dec 18, 2026 unless marked OPEN)

1. CONFIRMED: App name is "Athlete OS".
2. CONFIRMED: Plan weeks start Monday; **Week 1 = Mon Jan 4, 2027**; Jan 1-3 are "kickoff days" (baseline measurements, lift tests start).
3. CONFIRMED: A **workout logging** feature is included inside the Plan page (needed to track progressive overload). The owner did not explicitly list a Workouts view.
4. CONFIRMED: The starter Upper/Lower exercise template in section 7.3 is a placeholder the owner will edit. It is not personalized coaching. **REMINDER: once the website is done, remind the owner to review and update the starter exercises (and the owner's own numbers).**
5. CONFIRMED: "Readiness" is a self-defined score (section 7.1). Whoop's own score is called **Recovery** (0-100%). In Phase 2, show both side by side: Readiness (our formula) as the headline number and Whoop Recovery as a second number. OPEN: whether Whoop Recovery should replace it as the headline once connected.
6. CONFIRMED: Demo mode uses a **fixed demo date, Tue Mar 9, 2027** (week 10), so demo data looks coherent regardless of the real date.
7. OPEN: Exact calorie and fat/carb targets. They are calibrated from logs after 2-3 weeks (calibration card, section 7.2). Demo uses placeholders.

## 4. Technical architecture

**Recommended stack (Claude Code may deviate only with a stated reason):**

- **Next.js (App Router) + TypeScript** — UI, routes and API route handlers in one project.
- **Tailwind CSS** wired to CSS-variable design tokens (section 5). Themes switch by `data-theme` on `<html>`.
- **shadcn/ui + Radix** for accessible primitives (Dialog/Sheet, Tabs, Select, Switch, Tooltip, Progress, Skeleton).
- **Lucide** icons (16 / 20 / 24 px only).
- **Recharts** for charts (colors from `--chart-*` tokens, never the accent).
- **Drizzle ORM + a hosted SQL database** — Turso (libSQL/SQLite) or Neon (Postgres). Pick one, keep the schema portable.
- **Auth:** single password checked server-side against a hashed value in an environment variable; sets a signed, `httpOnly`, `Secure`, `SameSite=Lax` session cookie. Rate-limit login attempts.
- **Hosting:** Vercel (or equivalent). HTTPS only.
- **PWA:** web manifest, apple-touch-icon, `viewport-fit=cover`, safe-area insets, `theme-color` per theme, offline shell (optional in Phase 1).
- **Fonts:** Google Fonts / Fontshare with `display=swap` (per theme, section 5.3).
- **Testing:** Playwright for smoke tests and screenshots at iPhone (390x844) and Mac (1440x900) for every theme.

**Secrets rule:** no keys, passwords or tokens in source or client code. Use `.env.local` (git-ignored) and the host's environment settings.

### Phase map

| Phase | Scope |
|---|---|
| **P0 Design lock** | App shell, tokens, 4 themes, all 5 views with **demo data only**, quick-add sheet UI. Owner reviews the look. No database required (in-memory demo data). |
| **P1 Real data** | Login, database, real CRUD for every log (weight, waist, BF, steps, Whoop-by-hand, meals, workouts), settings, demo-mode toggle, export/import, deploy. |
| **P2 Whoop live** | Whoop OAuth + sync (recovery, sleep, cycle/strain, workouts, body). Sources view shows real status. |
| **P3 Nice-to-haves** | USDA food search (server-proxied key), progress photos, check-in report generator, offline mode, optional Apple Health import. |

## 5. Design system

### 5.1 Direction
Base archetype: **Dark Analytical** from the frontend-design skill (precision tool; glass panels; bento card grid; micro-only motion, CSS transitions, no scroll theater, no GSAP/Lenis). The four themes are **token swaps on one structure** (colors, radii, fonts, background treatment) — not four separate sites.

- **Narrative arc (dashboard):** orientation → clarity → confidence. The big headline tells you the one thing that matters today; cards give the proof.
- **The One Unforgettable Element:** the **plain-language headline** ("Recovery is on track. Readiness is 56.") with a large animated-on-load ring beside it. Every view opens this way.
- **Motion:** only micro. Transitions <= 150 ms, ease-out. Ring fills and number count-ups under 600 ms, once on load. Honor `prefers-reduced-motion`.

### 5.2 Tokens (all components must use these; no hardcoded colors/spacing)
Use the skill's `:root` token system: `--color-*`, `--space-*` (4 px grid), `--text-*`, `--radius-*`, `--shadow-*`/`--glow-*`, plus dashboard semantics:
`--color-positive/negative/warning` (+ `-subtle`) and `--chart-1..6`.
Theme-specific variables live under `[data-theme="glass|calm|editorial|night"]`.

### 5.3 The four themes

| Theme | Feel | Surface treatment | Display font | Body / data font | Background |
|---|---|---|---|---|---|
| **Glass** (default) | Moody, premium, like the reel | Frosted translucent cards, 1 px light borders, soft glow on ONE element per view | Geist (or Inter) | Geist / Geist Mono | Owner's photo + dark overlay |
| **Calm** | Soft, light, relaxed | Light warm cards, subtle shadows, rounded (radius-xl/2xl) | Plus Jakarta Sans | Plus Jakarta Sans / Geist Mono | Soft pale gradient, no photo (photo optional, faded) |
| **Editorial** | Magazine, refined | Warm off-white page, **no glass**, 1 px rules, generous whitespace, small-caps labels | Cormorant Garamond (or Playfair Display) | DM Sans / Geist Mono | Plain warm paper tone |
| **Night** | Near-black, OLED-friendly, minimal | Flat dark surfaces, thin borders, no blur at all | Geist | Geist / Geist Mono | Solid black-ish, no photo |

Theme switch: segmented control in the header (Mac) and in Settings (iPhone). Persist per user (database setting + `localStorage` fallback). Default: Glass.

### 5.4 Glass rules (from research — performance and accessibility)
- Use `backdrop-filter` on **only a few key surfaces** per view (e.g. the headline card, nav bar, sheets). Do not put blur on every card; many glass cards in a scrolling grid hurt mobile performance.
- Other cards use a **semi-opaque solid** fill that looks glassy without blur.
- Text must keep **WCAG AA contrast** over any background. Guarantee with an overlay layer; test with the brightest region of the owner's photo.
- Provide a solid fallback: `@supports not (backdrop-filter: blur(1px))` and `@media (prefers-reduced-transparency: reduce)`.
- Never animate `backdrop-filter`.

### 5.5 Typography (five roles)
Display (headline), Heading, Subheading, Body, Label/Caps — per the skill's table. Labels are uppercase with 0.08–0.14em tracking; nothing else is uppercase. Numbers use tabular figures (`font-variant-numeric: tabular-nums`) so values do not jitter.

### 5.6 Layout
- **Mac (>= 1024 px):** left sidebar (~240 px), content max-width ~1280 px, bento grid (12 columns).
- **Tablet (768–1023):** sidebar collapses to icons.
- **iPhone (< 768):** bottom tab bar (4 tabs) + gear icon in the header; KPI row becomes a 2-column grid; charts simplify; tables scroll horizontally inside their card; respect safe-area insets; minimum 44 px tap targets.
- **Quick-add:** a floating "+" button (above the tab bar on iPhone, bottom-right on Mac) opens a bottom sheet (iPhone) / dialog (Mac).

### 5.7 States (required for every data surface)
Hover, focus-visible, active, disabled for every control; skeleton loaders; designed empty states; inline form errors. Empty-state copy is encouraging and says what to do next.

## 6. Pages (overview — full detail in WEBSITE_STRUCTURE.md)

1. **Login** `/login`
2. **Recovery** `/` (home)
3. **Nutrition** `/nutrition`
4. **Plan** `/plan` (sub-tabs: Year · This Week · Log · Progress)
5. **Sources** `/sources`
6. **Settings** `/settings`

## 7. Feature specs

### 7.1 Recovery (home)
**Headline engine** (plain-language, rule-based; one sentence + one sentence):
- Readiness >= 70: "Recovery is strong. Readiness is {n}." · >= 40 and < 70: "Recovery is on track. Readiness is {n}." · < 40: "Recovery is low. Readiness is {n}."
- Subline: "HRV {x} ms vs your {y} ms baseline · {h}h {m}m sleep · weekly volume {on track/behind}".

**Cards:** Readiness ring (0–100, own 60-day baseline note), HRV (value + delta vs baseline + 14-day sparkline), Resting HR, Sleep (hours + 7-day bars), Strain (Whoop strain or "—"), Weekly volume (sets this week vs target), Latest session (name, date, top set, total sets), Steps (today + 7-day bars), Countdown ("113 days to the June 30 check-in"), Body snapshot (weight, waist, BF with arrow vs plan).

**Phase 1 readiness formula (ASSUMPTION, documented in-app via an "How is this calculated?" tooltip):**
`score = 40% HRV-vs-baseline + 20% resting-HR-vs-baseline (lower is better) + 40% sleep-vs-8h`, each clamped 0–100; baseline = trailing 60-day median (needs >= 14 days of data, otherwise show "Building baseline" with a progress count). If a Whoop recovery % was entered that day, show it next to the score as "Whoop recovery".

### 7.2 Nutrition
- **Headline:** "Protein hit. 162 of 160 g." / "Protein is behind. 98 of 160 g." / "Calories on target."
- **Daily ring** (kcal consumed vs target) with protein, carbs, fat bars.
- **Food log** by meal (Breakfast, Lunch, Dinner, Snacks). Each entry: name, kcal, protein, carbs, fat. Tap to edit/delete.
- **Quick log:** one row — name, kcal, P/C/F — plus "Recent foods" chips to re-add in one tap, and "Save as favorite".
- **Targets card:** calories, protein 160 g (default), fat floor, carbs = remainder. Editable.
- **Calibration card (Q1 feature):** after >= 14 days of daily weight and meals, estimate maintenance = average intake − (trend weight change in lb x 3,500 ÷ days). Show the estimate, the suggested target (maintenance − ~250 kcal), and an "Apply to targets" button. Clearly labeled as an estimate.
- **Protein streak / logged days** mini chart (like the reel's "Protein, logged days").
- Phase 3: USDA food search (server-proxied key).

### 7.3 Plan (12-month plan + training)
**Year tab:** horizontal 12-month timeline in 4 quarters with phase labels (Q1 Learn & calibrate · Q2 Beach-season push · Q3 Finish the lean-out · Q4 Lean gain), a "NOW" marker, and a highlighted **June 30 deadline**. Below: **check-in cards** for Mar 31 / Jun 30 / Sep 30 / Dec 31 showing target vs actual (weight, body fat, waist, key lifts), status (upcoming / due / done), and a "Record check-in" button.

Illustrative glide path (from the finalized plan; recomputed at each check-in):

| Date | Weight (lb) | Body fat | Lean mass (lb) |
|---|---|---|---|
| Jan 1 | 180 | ~24% (to re-measure) | ~137 |
| Mar 31 | ~174 | ~20% | ~139 |
| Jun 30 | ~168 | ~15-16% | ~141.5 |
| Sep 30 | ~165 | ~14% | ~142.5 |
| Dec 31 | ~170 | mid-teens | ~144.5 |

**This Week tab:** Mon–Sun columns (as in the reel). Starter template (ASSUMPTION, editable):
- Mon **Upper A**: bench press · barbell/cable row · overhead press · lat pulldown · lateral raise · triceps pushdown · biceps curl
- Tue **Lower A**: squat · Romanian deadlift · leg press · leg curl · standing calf raise · plank
- Wed rest + steps goal
- Thu **Upper B**: incline dumbbell press · pull-up/assisted pull-up · dumbbell shoulder press · seated row · face pull · curl · triceps extension
- Fri **Lower B**: deadlift (or trap-bar) · split squat · hip thrust · leg extension · calf raise · abdominal work
- Sat/Sun rest (optional walk or light activity)
Rep range 6–12, finish sets with 1–3 reps in reserve; progress by double progression (add reps, then add weight). Sessions 60–90 min.

**Log tab:** start a session (pre-filled from the template), enter weight x reps per set (with last session's numbers shown for reference), finish → saves, updates weekly volume.

**Progress tab:** weight chart (daily dots + 7-day trend line + planned glide path), waist chart, body-fat chart, lift charts (estimated 1RM or top-set weight over time), baseline-test card for weeks 1–2.

### 7.4 Sources
Cards: **Whoop** (Phase 1: "Manual entry"; Phase 2: connection status, last sync, what it feeds: recovery, HRV, resting HR, sleep, strain, workouts), **Steps** (manual), **Manual entries** (weight, waist, body fat, meals, workouts). Coverage bars for the last 90 days per metric. A "Connect Whoop" button is shown disabled with "Coming in Phase 2" until then.

### 7.5 Settings
Theme · Start date · Targets (calories, protein, fat floor) · Goals (weights, check-in dates) · Units (fixed to lb/mi/in, shown read-only) · Demo mode toggle (with confirm) · Export data (JSON + CSV) · Import · Change password · Sign out.

### 7.6 Quick-add sheet
Tabs: **Meal · Weight · Waist/BF · Steps · Whoop day · Workout**. Each is a short form with sensible defaults (today's date, last values pre-filled), inline validation, and a success toast.

### 7.7 Demo mode
A seeded dataset anchored to **Tue Mar 9, 2027**: ~68 days of weight (180 → ~175.8 with natural noise), HRV/RHR/sleep, steps, three weeks of meals, ~30 logged sessions, Q1 check-in "upcoming". Numbers must look **realistic and slightly imperfect** (missed days, a bad-sleep day, a PR). Every screen shows a small "Demo data" pill while demo mode is on. Turning demo mode off clears demo rows only and starts from the real plan baseline.

## 8. Data model (Drizzle; portable SQL)

- `settings` (key, value)
- `phases` (id, name, start, end, focus) · `checkpoints` (id, date, target_weight, target_bf, target_waist, notes, status, actual_json)
- `weights` (date PK, lb) · `measurements` (date, waist_in, bf_pct, method)
- `recovery_days` (date PK, readiness_override, whoop_recovery_pct, hrv_ms, rhr_bpm, sleep_minutes, strain, source)
- `steps` (date PK, steps, source)
- `meals` (id, date, time, meal_type, name, kcal, protein_g, carbs_g, fat_g) · `saved_foods` (id, name, kcal, p, c, f)
- `exercises` (id, name, muscle_group) · `templates` (id, name, weekday) · `template_exercises` (template_id, exercise_id, sets, rep_low, rep_high)
- `workouts` (id, date, template_id, duration_min, notes) · `sets` (id, workout_id, exercise_id, set_no, weight_lb, reps, rir)
- `source_status` (name, status, last_sync, details_json)
- Every row has `is_demo` (boolean) so demo mode can be cleared cleanly.

## 9. API (all behind the session cookie)
`POST /api/auth/login` · `POST /api/auth/logout` · `GET/PUT /api/settings` · `GET/POST/PUT/DELETE /api/{weights,measurements,recovery,steps,meals,saved-foods,workouts}` · `GET /api/summary?date=` (everything the home page needs in one call) · `POST /api/demo/enable|disable` · `GET /api/export` · `POST /api/import` · (P2) `GET /api/whoop/connect` · `GET /api/whoop/callback` · `POST /api/whoop/sync`.

## 10. Security and privacy
Single owner; health data is sensitive. Password hash in env var; signed httpOnly cookie; login rate limiting; HTTPS only; no analytics/trackers; no third-party scripts except fonts; security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`); never log health values; `robots` noindex; backups via the export button. Whoop tokens (P2) are stored server-side and encrypted.

## 11. Accessibility and performance targets
WCAG AA contrast in all four themes; full keyboard navigation; visible focus rings; semantic HTML (`header/nav/main/section`); charts have text summaries; reduced-motion and reduced-transparency respected; Lighthouse performance >= 90 on iPhone profile; first load under ~200 KB JS gzipped where practical; background photo optimized (AVIF/WebP, ~2000 px max, lazy where possible).

## 12. Definition of done (per phase)
P0 is done when: all five views render in all four themes at iPhone and Mac sizes with demo data, screenshots reviewed by the owner, no console errors, no hardcoded colors, every button in `WEBSITE_STRUCTURE.md` exists and is wired to a stub or real action.
P1 is done when: data persists across devices, login works, every quick-add saves and updates the dashboard, demo mode toggles cleanly, export/import round-trips, deployed and installable on iPhone.

## 13. Out of scope
Home Screen widget, AI coach/chat, multi-user, social sharing, native app, Apple Health/Google Fit integrations (P3 optional), Brain/knowledge graph.
