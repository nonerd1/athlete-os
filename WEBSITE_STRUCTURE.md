# Athlete OS — Website Structure Map

Purpose: a lookup table so any change request ("make the recovery ring bigger", "move the Add meal button") can be located in seconds.
**Rule for Claude Code: whenever you add, rename, move or delete a page, component, button or API route, update this file in the same change.**

Companion files: `WEBSITE_PLAN.md` (what and why), `ATHLETE_OS_PLAN.md` (training numbers), `DESIGN.md` (visual system).

---

## 0. Naming convention (the key to finding things)

Every meaningful element carries a stable ID in the markup:
`data-ui="<page>.<section>.<element>"`, e.g. `data-ui="nutrition.foodlog.add-btn"`.
- Pages: `login`, `today`, `train`, `nutrition`, `plan`, `settings`, `shell` (nav/header), `quickadd` (the + sheet).
- The same ID is used in Playwright tests and in this file. Search the repo for the ID to find the component.
- Components are named in PascalCase after their ID section (e.g. `nutrition.foodlog` → `FoodLog.tsx`).

## 1. Route map

| Route | Page ID | Purpose | File |
|---|---|---|---|
| `/login` | `login` | Single-password sign-in | `app/login/page.tsx` |
| `/` | `today` | Home: Whoop recovery, today's session, HRV, sleep, volume, body, last week | `app/(app)/page.tsx` |
| `/train` | `train` | This week's schedule, after-the-fact workout log, history | `app/(app)/train/page.tsx` |
| `/nutrition` | `nutrition` | Calories, macros, food log, targets, calibration | `app/(app)/nutrition/page.tsx` |
| `/plan` | `plan` | 12-month plan, check-ins, progress charts | `app/(app)/plan/page.tsx` |
| `/settings` | `settings` | Theme, targets, goals, data (sources, coverage, export/import), demo, password | `app/(app)/settings/page.tsx` |

`app/(app)/layout.tsx` = authenticated shell (sidebar, tab bar, header, quick-add). Unauthenticated requests redirect to `/login` (Next.js request guard: `proxy.ts` or `middleware.ts`, per installed version).

## 2. Folder structure

```
athlete-os/
├─ ATHLETE_OS_PLAN.md  WEBSITE_PLAN.md  WEBSITE_STRUCTURE.md  CLAUDE_CODE_PROMPT.md
├─ ATHLETE_OS_DESIGN_TOOLS.md  DESIGN.md  PRODUCT.md  CLAUDE.md
├─ reference/                    reel screenshots (design reference only)
├─ public/
│  ├─ backgrounds/               user photo (original → optimized .avif/.webp, landscape + portrait) + placeholder
│  ├─ icons/                     Home Screen + apple-touch icons
│  └─ manifest.webmanifest
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              root: fonts (next/font), <html data-theme>, metadata, Home Screen tags
│  │  ├─ globals.css             imports tokens + themes
│  │  ├─ login/page.tsx
│  │  ├─ (app)/layout.tsx        AppShell
│  │  ├─ (app)/page.tsx          Today
│  │  ├─ (app)/train/page.tsx
│  │  ├─ (app)/nutrition/page.tsx
│  │  ├─ (app)/plan/page.tsx
│  │  ├─ (app)/settings/page.tsx
│  │  └─ api/...                 route handlers (see section 6)
│  ├─ styles/
│  │  ├─ tokens.css              spacing, type scale, radius, semantic colors, chart colors
│  │  └─ themes/ glass.css calm.css editorial.css night.css
│  ├─ components/
│  │  ├─ shell/                  Sidebar, TabBar, Header, ThemeSwitcher, DemoPill, Background
│  │  ├─ ui/                     shadcn primitives (Button, Card, Sheet, Tabs, ...)
│  │  ├─ today/ train/ nutrition/ plan/ settings/ quickadd/
│  │  └─ charts/                 Ring, Sparkline, BarsMini, LineChart wrappers
│  ├─ lib/
│  │  ├─ headline.ts             plain-language headline engine (Whoop recovery bands)
│  │  ├─ recovery.ts             recovery bands, HRV/RHR 30-day medians
│  │  ├─ trend.ts                7-day trend weight, weekly rate vs target
│  │  ├─ calibration.ts          maintenance-calorie estimate (fully logged days only)
│  │  ├─ volume.ts               weekly sets done vs planned-to-date
│  │  ├─ one-rep-max.ts          Epley estimate
│  │  ├─ plan-model.ts           phases, checkpoints, glide path
│  │  ├─ dates.ts                week numbering (week 1 = Mon Jan 4, 2027), demo clock
│  │  ├─ data-source.ts          picks demo generator or database
│  │  └─ units.ts                lb/mi/in formatting
│  ├─ data/
│  │  ├─ demo/                   demo dataset generator (seeded, realistic noise; never written to DB)
│  │  └─ templates.ts            starter Upper/Lower template
│  └─ db/                        Drizzle schema, queries, migrations, seed (P1)
├─ widget/                       (P3) Scriptable script for iPhone Home/Lock Screen
└─ tests/                        Vitest (lib) + Playwright (smoke + screenshots per theme/viewport)
```

## 3. Shell (appears on every authenticated page)

| ID | Element | Where | Does | Component |
|---|---|---|---|---|
| `shell.sidebar` | Sidebar nav | Mac/tablet, left | Links to the 4 tabs + Settings; collapses to icons < 1024 px | `Sidebar.tsx` |
| `shell.sidebar.link-today` / `-train` / `-nutrition` / `-plan` / `-settings` | Nav links | Sidebar | Navigate | `Sidebar.tsx` |
| `shell.tabbar` | Bottom tab bar | iPhone | 4 tabs: Today, Train, Nutrition, Plan | `TabBar.tsx` |
| `shell.tabbar.link-today` / `-train` / `-nutrition` / `-plan` | Tab links | Tab bar | Navigate | `TabBar.tsx` |
| `shell.header` | Top header | All | Page title (small), date + week number, demo pill, theme switcher (Mac), gear (iPhone) | `Header.tsx` |
| `shell.header.theme-switcher` | Segmented control: Glass / Calm / Editorial / Night | Header (Mac) | Sets `data-theme`, saves setting | `ThemeSwitcher.tsx` |
| `shell.header.settings-btn` | Gear icon | Header (iPhone) | Go to `/settings` | `Header.tsx` |
| `shell.header.demo-pill` | "Demo data" pill | Header (only when demo mode on) | Link to Settings → demo toggle | `DemoPill.tsx` |
| `shell.fab` | Floating "+" | All pages | Opens Quick-add sheet | `QuickAddFab.tsx` |
| `shell.background` | Background photo + overlay (or gradient / solid per theme) | Behind everything | Theme-dependent; contrast overlay | `Background.tsx` |

## 4. Pages in detail

### 4.1 `login` — `/login`
| ID | Element | Does |
|---|---|---|
| `login.form` | Card with password field | Submits to `POST /api/auth/login` |
| `login.password-input` | Password input | Inline error on wrong password; lockout message after rate limit |
| `login.submit-btn` | "Unlock" button | Loading state; on success → `/` |

### 4.2 `today` — `/` (home)
| ID | Section / element | Notes | Component |
|---|---|---|---|
| `today.headline` | Big headline + subline | From `lib/headline.ts` | `TodayHeadline.tsx` |
| `today.log-whoop-btn` | "Log today's Whoop numbers" | Shown when today has no Whoop entry; opens Quick-add → Whoop day | `TodayHeadline.tsx` |
| `today.recovery-ring` | Whoop Recovery % ring, colored by band | Empty state when not logged | `RecoveryCard.tsx` |
| `today.recovery-info-btn` | "What is this?" | Tooltip: number comes from Whoop; band meanings | `RecoveryCard.tsx` |
| `today.session-card` | Today's planned session or "Rest day" | | `TodaySessionCard.tsx` |
| `today.session-log-btn` | "Log this workout" | Opens Train → Log pre-filled | `TodaySessionCard.tsx` |
| `today.hrv-card` | HRV value, delta vs 30-day median, 14-day sparkline | | `HrvCard.tsx` |
| `today.rhr-card` | Resting HR + trend | | `RhrCard.tsx` |
| `today.sleep-card` | Sleep hours + 7-day bars | | `SleepCard.tsx` |
| `today.strain-card` | Whoop strain or "—" | | `StrainCard.tsx` |
| `today.volume-card` | Sets this week vs planned to date | | `VolumeCard.tsx` |
| `today.latest-session-card` | Last logged session summary | Click → Train → Log history | `LatestSessionCard.tsx` |
| `today.steps-card` | Today's steps + 7-day bars | | `StepsCard.tsx` |
| `today.steps-add-btn` | "Add steps" | Opens Quick-add → Steps | `StepsCard.tsx` |
| `today.countdown-card` | Days to June 30 check-in | | `CountdownCard.tsx` |
| `today.body-card` | Trend weight, weekly rate vs target, waist, BF | Click → Plan → Progress | `BodySnapshotCard.tsx` |
| `today.lastweek-card` | Last week: trend change, protein days, sessions done/planned | | `LastWeekCard.tsx` |

### 4.3 `train` — `/train` (sub-tabs)
Sub-tab switcher: `train.tabs` (This Week · Log), state in the URL (`?tab=`).

**This Week** (`train.week`)
| ID | Element | Component |
|---|---|---|
| `train.week.headline` | e.g. "Week 10. 2 of 4 sessions logged." | `TrainHeadline.tsx` |
| `train.week.grid` | Mon–Sun columns, today highlighted | `WeekGrid.tsx` |
| `train.week.day-card-{mon..sun}` | Session name, exercise list, status (planned / logged / rest) | `DayCard.tsx` |
| `train.week.day-log-btn-{mon..sun}` | "Log this workout" | `DayCard.tsx` |
| `train.week.edit-template-btn` | "Edit template" | `TemplateEditor.tsx` |

**Log** (`train.log`)
| ID | Element | Component |
|---|---|---|
| `train.log.new-btn` | "Log a workout" | `WorkoutLog.tsx` |
| `train.log.form` | Date, template, kind (session / 1RM test), duration, strain, notes | `WorkoutForm.tsx` |
| `train.log.exercise-block-{n}` | Exercise with set rows (weight, reps, optional RIR), pre-filled from last time | `ExerciseBlock.tsx` |
| `train.log.add-set-btn` / `remove-set-btn` | Add / remove a set | `ExerciseBlock.tsx` |
| `train.log.add-exercise-btn` | Add an exercise | `WorkoutForm.tsx` |
| `train.log.save-btn` | "Save workout" | `WorkoutForm.tsx` |
| `train.log.cancel-btn` | "Cancel" (confirm if edited) | `WorkoutForm.tsx` |
| `train.log.history-list` | Past workouts; tap to view/edit | `WorkoutHistory.tsx` |
| `train.log.row-delete-btn` | Delete a workout (confirm) | `WorkoutHistory.tsx` |

### 4.4 `nutrition` — `/nutrition`
| ID | Section / element | Notes | Component |
|---|---|---|---|
| `nutrition.headline` | Headline + subline | Protein/calorie status | `NutritionHeadline.tsx` |
| `nutrition.date-nav` | Prev / Today / Next day | Browse past days | `DateNav.tsx` |
| `nutrition.daily-ring` | Calorie ring + P/C/F bars | | `DailyFuelCard.tsx` |
| `nutrition.foodlog` | Food log grouped by meal | Rows editable | `FoodLog.tsx` |
| `nutrition.foodlog.add-btn` | "Log a meal" | Opens Quick-add → Meal | `FoodLog.tsx` |
| `nutrition.foodlog.row-edit-btn` / `row-delete-btn` | Edit / delete entry | Delete asks for confirm | `FoodLogRow.tsx` |
| `nutrition.foodlog.day-complete` | "Day fully logged" checkmark | Feeds calibration | `FoodLog.tsx` |
| `nutrition.recent-foods` | Recent/favorite chips | One tap re-adds | `RecentFoods.tsx` |
| `nutrition.targets-card` | Calories, protein, fat floor, carbs | | `TargetsCard.tsx` |
| `nutrition.targets-edit-btn` | "Edit targets" | Opens dialog | `TargetsCard.tsx` |
| `nutrition.calibration-card` | Maintenance estimate (needs >= 14 fully logged days) | Disabled state with progress count | `CalibrationCard.tsx` |
| `nutrition.calibration-apply-btn` | "Apply to targets" | Writes new calorie target after confirm | `CalibrationCard.tsx` |
| `nutrition.protein-days-chart` | Protein days-hit bars | | `ProteinDaysChart.tsx` |

### 4.5 `plan` — `/plan` (sub-tabs)
Sub-tab switcher: `plan.tabs` (Year · Progress), state in the URL (`?tab=`).

**Year** (`plan.year`)
| ID | Element | Component |
|---|---|---|
| `plan.year.headline` | e.g. "Week 10 of 52. Lean-out on track." | `PlanHeadline.tsx` |
| `plan.year.timeline` | 12-month timeline, 4 quarters, NOW marker, June 30 deadline marker | `YearTimeline.tsx` |
| `plan.year.phase-card-q1` … `-q4` | Phase cards (focus, targets) | `PhaseCard.tsx` |
| `plan.year.checkin-card-mar31` / `-jun30` / `-sep30` / `-dec31` | Target vs actual, status | `CheckinCard.tsx` |
| `plan.year.record-checkin-btn` | "Record check-in" (enabled from 7 days before) | `CheckinCard.tsx` |
| `plan.year.glidepath-chart` | Planned vs actual weight path | `GlidePathChart.tsx` |

**Progress** (`plan.progress`)
| ID | Element | Component |
|---|---|---|
| `plan.progress.weight-chart` | Daily dots + 7-day trend + plan line | `WeightChart.tsx` |
| `plan.progress.waist-chart` | Weekly waist | `WaistChart.tsx` |
| `plan.progress.bf-chart` | Body-fat estimates, one series per method | `BodyFatChart.tsx` |
| `plan.progress.lift-charts` | True 1RM markers + estimated 1RM per main lift | `LiftCharts.tsx` |
| `plan.progress.baseline-card` | Weeks 1–2 1RM test results | `BaselineCard.tsx` |
| `plan.progress.log-measure-btn` | "Log measurement" → Quick-add → Waist/BF | `BaselineCard.tsx` |
| `plan.progress.log-1rm-btn` | "Log a 1RM test" → Train → Log (kind = 1RM test) | `BaselineCard.tsx` |

### 4.6 `settings` — `/settings`
| ID | Element | Does | Component |
|---|---|---|---|
| `settings.theme-section` | Theme picker (4 swatch cards) | Sets theme | `ThemePicker.tsx` |
| `settings.start-date-input` | Plan start date | Recomputes weeks/phases | `PlanSettings.tsx` |
| `settings.targets-section` | Calories, protein, fat floor | Saves targets | `TargetsSettings.tsx` |
| `settings.goals-section` | Goal weights, waist, check-in dates | Saves goals | `GoalsSettings.tsx` |
| `settings.units-info` | Units (lb/mi/in) read-only | — | `UnitsInfo.tsx` |
| `settings.data-section` | Sources (Whoop, Steps, Smart scale — all manual) + 90-day coverage bars | — | `DataSettings.tsx` |
| `settings.whoop-connect-btn` | "Connect Whoop" — **disabled, "Coming in Phase 2"** | — | `DataSettings.tsx` |
| `settings.export-btn` | Export JSON / CSV | `GET /api/export` | `DataSettings.tsx` |
| `settings.import-btn` | Import JSON | `POST /api/import` (validate first) | `DataSettings.tsx` |
| `settings.demo-switch` | Demo mode on/off | Confirm dialog; switches data source only | `DemoSwitch.tsx` |
| `settings.password-form` | Change password | `PUT /api/auth/password` | `PasswordForm.tsx` |
| `settings.signout-btn` | Sign out | `POST /api/auth/logout` | `AccountSettings.tsx` |

### 4.7 `quickadd` — the "+" sheet (bottom sheet on iPhone, dialog on Mac)
| ID | Element | Fields | Saves to |
|---|---|---|---|
| `quickadd.tabs` | Meal · Weight · Waist/BF · Steps · Whoop day · Workout | — | — |
| `quickadd.meal-form` | Name, kcal, P, C, F, meal type, date/time; "Save as favorite" | `meals`, `saved_foods` | `POST /api/meals` |
| `quickadd.weight-form` | Weight (lb), date | `weights` | `POST /api/weights` |
| `quickadd.measure-form` | Waist (in), body fat (%), method (smart scale / tape / other), date | `measurements` | `POST /api/measurements` |
| `quickadd.steps-form` | Steps, date | `steps` | `POST /api/steps` |
| `quickadd.whoop-form` | Recovery %, HRV ms, resting HR, sleep h:mm, strain, date | `recovery_days` | `POST /api/recovery` |
| `quickadd.workout-form` | Pick template + date → opens `train.log.form` | `workouts`, `sets` | `POST /api/workouts` |
| `quickadd.save-btn` | "Save" (per form) | Inline validation, success toast | — |
| `quickadd.cancel-btn` | "Cancel" | Close sheet | — |

## 5. Shared UI building blocks

| Component | File | Used by |
|---|---|---|
| `Ring` (progress ring, animated once) | `components/charts/Ring.tsx` | recovery, daily fuel |
| `Sparkline` | `components/charts/Sparkline.tsx` | HRV, RHR |
| `BarsMini` (7-day bars) | `components/charts/BarsMini.tsx` | sleep, steps |
| `Tile` (one token-driven card; glass/solid variant from theme) | `components/ui/Tile.tsx` | every card |
| `Headline` (big sentence + subline) | `components/ui/Headline.tsx` | top of every page |
| `EmptyState`, `Skeleton`, `Toast` | `components/ui/` | every data surface |
| `ConfirmDialog` | `components/ui/ConfirmDialog.tsx` | deletes, demo toggle, apply targets |

## 6. API routes

| Route | Methods | Used by (ID) |
|---|---|---|
| `/api/auth/login`, `/api/auth/logout` | POST | `login.submit-btn`, `settings.signout-btn` |
| `/api/auth/password` | PUT | `settings.password-form` |
| `/api/settings` | GET, PUT | theme, targets, goals, start date, demo flag |
| `/api/summary` | GET `?date=` | page loaders |
| `/api/weights`, `/api/measurements`, `/api/steps`, `/api/recovery` | GET, POST, PUT, DELETE | `quickadd.*` forms, charts |
| `/api/meals`, `/api/saved-foods`, `/api/nutrition-days` | GET, POST, PUT, DELETE | `nutrition.*`, `quickadd.meal-form` |
| `/api/workouts`, `/api/templates` | GET, POST, PUT, DELETE | `train.*` |
| `/api/demo/enable`, `/api/demo/disable` | POST | `settings.demo-switch` |
| `/api/export`, `/api/import` | GET, POST | `settings.export-btn`, `settings.import-btn` |
| `/api/whoop/connect`, `/callback`, `/sync` | GET, GET, POST | **Phase 2** — `settings.whoop-connect-btn` |
| `/api/widget` | GET (read-only token) | **Phase 3** — Scriptable widget |

## 7. Theme architecture

- `<html data-theme="glass|calm|editorial|night">`. Tokens in `styles/tokens.css`; per-theme overrides in `styles/themes/*.css`. `DESIGN.md` describes every token; the CSS must match it.
- Components never contain color or font literals — only tokens/classes. To restyle a theme, edit only its file (and `DESIGN.md`).
- Per-theme switches that components read through tokens: `--surface-blur` (0 for Editorial/Night), `--card-radius`, `--font-display`, `--font-body`, `--font-mono`, `--bg-image` (photo / gradient / none), `--bg-overlay`.
- `Background.tsx` reads `--bg-image`; the owner's photo lives in `public/backgrounds/`.

## 8. Data flow

`Page (server component) → lib/data-source.ts → demo generator or database → props → client cards`. Mutations: `Quick-add form → POST /api/... → revalidate path → toast` (in demo mode: in-memory only, toast says so). Demo mode uses a fixed demo clock in `lib/dates.ts` (Tue Mar 9, 2027); real mode uses the real date in the owner's time zone.

## 9. "Where do I change X?" cheat sheet

| I want to change… | Go to |
|---|---|
| Colors, fonts, radii of one theme | `DESIGN.md` + `styles/themes/<theme>.css` |
| Spacing / type scale across all themes | `DESIGN.md` + `styles/tokens.css` |
| The wording of a headline | `lib/headline.ts` |
| Recovery bands / HRV comparison | `lib/recovery.ts` |
| Trend weight / weekly pace | `lib/trend.ts` |
| The 12-month phases, check-in dates, glide path | `lib/plan-model.ts` (+ Settings → Goals) |
| The Upper/Lower exercises | `data/templates.ts` (or Train → This Week → Edit template) |
| Demo numbers | `data/demo/` |
| A card's layout | `components/<page>/<Card>.tsx` (find via its `data-ui` ID above) |
| Nav items / order | `components/shell/Sidebar.tsx` and `TabBar.tsx` |
| Which fields a quick-add form has | `components/quickadd/<X>Form.tsx` + its API route |
| Database fields | `db/schema.ts` + a migration |
| Background photo | `public/backgrounds/` + `Background.tsx` |
| The widget | `widget/` + `/api/widget` (Phase 3) |
