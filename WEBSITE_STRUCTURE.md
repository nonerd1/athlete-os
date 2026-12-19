# Athlete OS — Website Structure Map

Purpose: a lookup table so any change request ("make the readiness ring bigger", "move the Add meal button") can be located in seconds.
**Rule for Claude Code: whenever you add, rename, move or delete a page, component, button or API route, update this file in the same change.**

Companion files: `WEBSITE_PLAN.md` (what and why), `ATHLETE_OS_PLAN.md` (training numbers).

---

## 0. Naming convention (the key to finding things)

Every meaningful element carries a stable ID in the markup:
`data-ui="<page>.<section>.<element>"`, e.g. `data-ui="nutrition.foodlog.add-btn"`.
- Pages: `login`, `recovery`, `nutrition`, `plan`, `sources`, `settings`, `shell` (nav/header), `quickadd` (the + sheet).
- The same ID is used in Playwright tests and in this file. Search the repo for the ID to find the component.
- Components are named in PascalCase after their ID section (e.g. `nutrition.foodlog` → `FoodLog.tsx`).

## 1. Route map

| Route | Page ID | Purpose | File |
|---|---|---|---|
| `/login` | `login` | Single-password sign-in | `app/login/page.tsx` |
| `/` | `recovery` | Home: readiness, HRV, sleep, volume, body snapshot | `app/(app)/page.tsx` |
| `/nutrition` | `nutrition` | Calories, macros, food log, targets, calibration | `app/(app)/nutrition/page.tsx` |
| `/plan` | `plan` | 12-month plan, this week, workout log, progress | `app/(app)/plan/page.tsx` |
| `/sources` | `sources` | Whoop, steps, manual entries, coverage | `app/(app)/sources/page.tsx` |
| `/settings` | `settings` | Theme, targets, goals, demo mode, export, password | `app/(app)/settings/page.tsx` |

`app/(app)/layout.tsx` = authenticated shell (sidebar, tab bar, header, quick-add). Unauthenticated requests redirect to `/login` (middleware).

## 2. Folder structure

```
athlete-os/
├─ ATHLETE_OS_PLAN.md  WEBSITE_PLAN.md  WEBSITE_STRUCTURE.md  CLAUDE_CODE_PROMPT.md
├─ reference/                    reel screenshots (design reference only)
├─ public/
│  ├─ backgrounds/               user photo (user.jpg → optimized .avif/.webp) + placeholder
│  ├─ icons/                     PWA + apple-touch icons
│  └─ manifest.webmanifest
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              root: fonts, <html data-theme>, metadata, PWA tags
│  │  ├─ globals.css             imports tokens + themes
│  │  ├─ login/page.tsx
│  │  ├─ (app)/layout.tsx        AppShell
│  │  ├─ (app)/page.tsx          Recovery
│  │  ├─ (app)/nutrition/page.tsx
│  │  ├─ (app)/plan/page.tsx
│  │  ├─ (app)/sources/page.tsx
│  │  ├─ (app)/settings/page.tsx
│  │  └─ api/...                 route handlers (see section 6)
│  ├─ styles/
│  │  ├─ tokens.css              spacing, type scale, radius, semantic colors, chart colors
│  │  └─ themes/ glass.css calm.css editorial.css night.css
│  ├─ components/
│  │  ├─ shell/                  Sidebar, TabBar, Header, ThemeSwitcher, DemoPill, Background
│  │  ├─ ui/                     shadcn primitives (Button, Card, Sheet, Tabs, ...)
│  │  ├─ recovery/ nutrition/ plan/ sources/ settings/ quickadd/
│  │  └─ charts/                 Ring, Sparkline, BarsMini, LineChart wrappers
│  ├─ lib/
│  │  ├─ headline.ts             plain-language headline engine
│  │  ├─ readiness.ts            readiness formula + baselines
│  │  ├─ calibration.ts          maintenance-calorie estimate
│  │  ├─ plan-model.ts           phases, checkpoints, glide path
│  │  ├─ dates.ts                week numbering, demo clock (fixed demo date)
│  │  └─ units.ts                lb/mi/in formatting
│  ├─ data/
│  │  ├─ demo/                   demo dataset generator (seeded, realistic noise)
│  │  └─ templates.ts            starter Upper/Lower template
│  └─ db/                        Drizzle schema, queries, migrations, seed
└─ tests/                        Playwright (smoke + screenshots per theme/viewport)
```

## 3. Shell (appears on every authenticated page)

| ID | Element | Where | Does | Component |
|---|---|---|---|---|
| `shell.sidebar` | Sidebar nav | Mac/tablet, left | Links to the 5 pages; collapses to icons < 1024 px | `Sidebar.tsx` |
| `shell.sidebar.link-recovery` / `-nutrition` / `-plan` / `-sources` | Nav links | Sidebar | Navigate | `Sidebar.tsx` |
| `shell.tabbar` | Bottom tab bar | iPhone | 4 tabs: Recovery, Nutrition, Plan, Sources | `TabBar.tsx` |
| `shell.header` | Top header | All | Page title (small), date, demo pill, theme switcher (Mac), gear | `Header.tsx` |
| `shell.header.theme-switcher` | Segmented control: Glass / Calm / Editorial / Night | Header (Mac) | Sets `data-theme`, saves setting | `ThemeSwitcher.tsx` |
| `shell.header.settings-btn` | Gear icon | Header | Go to `/settings` | `Header.tsx` |
| `shell.header.demo-pill` | "Demo data" pill | Header (only when demo mode on) | Link to Settings → demo toggle | `DemoPill.tsx` |
| `shell.fab` | Floating "+" | All pages | Opens Quick-add sheet | `QuickAddFab.tsx` |
| `shell.background` | Background photo + overlay (or gradient / solid per theme) | Behind everything | Theme-dependent; contrast overlay | `Background.tsx` |

## 4. Pages in detail

### 4.1 `login` — `/login`
| ID | Element | Does |
|---|---|---|
| `login.form` | Card with password field | Submits to `POST /api/auth/login` |
| `login.password-input` | Password input | Inline error on wrong password; shows lockout message after rate limit |
| `login.submit-btn` | "Unlock" button | Loading state; on success → `/` |

### 4.2 `recovery` — `/` (home)
| ID | Section / element | Notes | Component |
|---|---|---|---|
| `recovery.headline` | Big headline + subline | From `lib/headline.ts`; "One Unforgettable Element" | `RecoveryHeadline.tsx` |
| `recovery.readiness-ring` | Readiness ring 0–100 | Own 60-day baseline note; "Building baseline" state | `ReadinessCard.tsx` |
| `recovery.readiness-info-btn` | "How is this calculated?" | Opens tooltip/sheet with the formula | `ReadinessCard.tsx` |
| `recovery.hrv-card` | HRV value, delta, 14-day sparkline | | `HrvCard.tsx` |
| `recovery.rhr-card` | Resting HR + trend | | `RhrCard.tsx` |
| `recovery.sleep-card` | Sleep hours + 7-day bars | | `SleepCard.tsx` |
| `recovery.strain-card` | Strain (Whoop or "—") | | `StrainCard.tsx` |
| `recovery.volume-card` | Weekly sets vs target | | `VolumeCard.tsx` |
| `recovery.latest-session-card` | Last lifting session summary | Click → `plan` Log tab | `LatestSessionCard.tsx` |
| `recovery.steps-card` | Today's steps + 7-day bars | Quick "Add steps" link | `StepsCard.tsx` |
| `recovery.countdown-card` | Days to June 30 check-in | | `CountdownCard.tsx` |
| `recovery.body-card` | Weight, waist, BF vs plan | Click → `plan` Progress tab | `BodySnapshotCard.tsx` |
| `recovery.log-whoop-btn` | "Log today's Whoop numbers" | Opens Quick-add → Whoop day | `RecoveryHeadline.tsx` |

### 4.3 `nutrition` — `/nutrition`
| ID | Section / element | Notes | Component |
|---|---|---|---|
| `nutrition.headline` | Headline + subline | Protein/calorie status | `NutritionHeadline.tsx` |
| `nutrition.date-nav` | Prev / Today / Next day | Browse past days | `DateNav.tsx` |
| `nutrition.daily-ring` | Calorie ring + P/C/F bars | | `DailyFuelCard.tsx` |
| `nutrition.foodlog` | Food log grouped by meal | Rows editable | `FoodLog.tsx` |
| `nutrition.foodlog.add-btn` | "Log a meal" | Opens Quick-add → Meal | `FoodLog.tsx` |
| `nutrition.foodlog.row-edit-btn` / `row-delete-btn` | Edit / delete entry | Delete asks for confirm | `FoodLogRow.tsx` |
| `nutrition.recent-foods` | Recent/favorite chips | One tap re-adds | `RecentFoods.tsx` |
| `nutrition.targets-card` | Calories, protein, fat floor, carbs | | `TargetsCard.tsx` |
| `nutrition.targets-edit-btn` | "Edit targets" | Opens dialog | `TargetsCard.tsx` |
| `nutrition.calibration-card` | Maintenance estimate (needs >= 14 days) | Disabled state until enough data | `CalibrationCard.tsx` |
| `nutrition.calibration-apply-btn` | "Apply to targets" | Writes new calorie target after confirm | `CalibrationCard.tsx` |
| `nutrition.protein-days-chart` | Protein logged-days bars | | `ProteinDaysChart.tsx` |

### 4.4 `plan` — `/plan` (sub-tabs)
Sub-tab switcher: `plan.tabs` (Year · This Week · Log · Progress), `Tabs` from shadcn, state kept in the URL (`?tab=`).

**Year** (`plan.year`)
| ID | Element | Component |
|---|---|---|
| `plan.year.headline` | e.g. "Week 10 of 52. Lean-out on track." | `PlanHeadline.tsx` |
| `plan.year.timeline` | 12-month timeline, 4 quarters, NOW marker, June 30 deadline marker | `YearTimeline.tsx` |
| `plan.year.phase-card-q1` … `-q4` | Phase cards (focus, targets) | `PhaseCard.tsx` |
| `plan.year.checkin-card-mar31` / `-jun30` / `-sep30` / `-dec31` | Target vs actual, status | `CheckinCard.tsx` |
| `plan.year.record-checkin-btn` | "Record check-in" (enabled near/after date) | `CheckinCard.tsx` |
| `plan.year.glidepath-chart` | Planned vs actual weight path | `GlidePathChart.tsx` |

**This Week** (`plan.week`)
| ID | Element | Component |
|---|---|---|
| `plan.week.grid` | Mon–Sun columns, today highlighted | `WeekGrid.tsx` |
| `plan.week.day-card-{mon..sun}` | Session name, exercise list, status | `DayCard.tsx` |
| `plan.week.start-session-btn` | "Start session" (on today's card) | `DayCard.tsx` |
| `plan.week.edit-template-btn` | "Edit template" | `TemplateEditor.tsx` |

**Log** (`plan.log`)
| ID | Element | Component |
|---|---|---|
| `plan.log.session-header` | Session name, timer, date | `SessionHeader.tsx` |
| `plan.log.exercise-block-{n}` | Exercise with set rows (weight, reps, RIR) + last time's numbers | `ExerciseBlock.tsx` |
| `plan.log.add-set-btn` | "Add set" | `ExerciseBlock.tsx` |
| `plan.log.finish-btn` | "Finish session" → saves, shows summary | `SessionHeader.tsx` |
| `plan.log.discard-btn` | "Discard" (confirm) | `SessionHeader.tsx` |
| `plan.log.history-list` | Past sessions | `SessionHistory.tsx` |

**Progress** (`plan.progress`)
| ID | Element | Component |
|---|---|---|
| `plan.progress.weight-chart` | Daily dots + 7-day trend + plan line | `WeightChart.tsx` |
| `plan.progress.waist-chart` | Weekly waist | `WaistChart.tsx` |
| `plan.progress.bf-chart` | Body-fat estimates | `BodyFatChart.tsx` |
| `plan.progress.lift-charts` | Top-set / est. 1RM per main lift | `LiftCharts.tsx` |
| `plan.progress.baseline-card` | Weeks 1–2 baseline test results | `BaselineCard.tsx` |
| `plan.progress.log-measure-btn` | "Log measurement" → Quick-add → Waist/BF | `BaselineCard.tsx` |

### 4.5 `sources` — `/sources`
| ID | Element | Component |
|---|---|---|
| `sources.headline` | e.g. "3 sources. One view." | `SourcesHeadline.tsx` |
| `sources.whoop-card` | Whoop: status, last sync, what it feeds | `WhoopCard.tsx` |
| `sources.whoop-connect-btn` | "Connect Whoop" — **disabled "Coming in Phase 2"** until P2 | `WhoopCard.tsx` |
| `sources.steps-card` | Steps (manual) | `StepsSourceCard.tsx` |
| `sources.manual-card` | Weight, waist, BF, meals, workouts (manual) | `ManualSourceCard.tsx` |
| `sources.coverage-card` | 90-day coverage bars per metric | `CoverageCard.tsx` |
| `sources.add-data-btn` | "Add data" → Quick-add | `SourcesHeadline.tsx` |

### 4.6 `settings` — `/settings`
| ID | Element | Does | Component |
|---|---|---|---|
| `settings.theme-section` | Theme picker (4 swatch cards) | Sets theme | `ThemePicker.tsx` |
| `settings.start-date-input` | Plan start date | Recomputes weeks/phases | `PlanSettings.tsx` |
| `settings.targets-section` | Calories, protein, fat floor | Saves targets | `TargetsSettings.tsx` |
| `settings.goals-section` | Goal weights, check-in dates | Saves goals | `GoalsSettings.tsx` |
| `settings.units-info` | Units (lb/mi/in) read-only | — | `UnitsInfo.tsx` |
| `settings.demo-switch` | Demo mode on/off | Confirm dialog; off clears `is_demo` rows | `DemoSwitch.tsx` |
| `settings.export-btn` | Export JSON / CSV | `GET /api/export` | `DataSettings.tsx` |
| `settings.import-btn` | Import JSON | `POST /api/import` (validate first) | `DataSettings.tsx` |
| `settings.password-form` | Change password | Server re-hash | `PasswordForm.tsx` |
| `settings.signout-btn` | Sign out | `POST /api/auth/logout` | `AccountSettings.tsx` |

### 4.7 `quickadd` — the "+" sheet (bottom sheet on iPhone, dialog on Mac)
| ID | Element | Fields | Saves to |
|---|---|---|---|
| `quickadd.tabs` | Meal · Weight · Waist/BF · Steps · Whoop day · Workout | — | — |
| `quickadd.meal-form` | Name, kcal, P, C, F, meal type, date/time; "Save as favorite" | `meals`, `saved_foods` | `POST /api/meals` |
| `quickadd.weight-form` | Weight (lb), date | `weights` | `POST /api/weights` |
| `quickadd.measure-form` | Waist (in), body fat (%), method, date | `measurements` | `POST /api/measurements` |
| `quickadd.steps-form` | Steps, date | `steps` | `POST /api/steps` |
| `quickadd.whoop-form` | Recovery %, HRV ms, resting HR, sleep h:mm, strain, date | `recovery_days` | `POST /api/recovery` |
| `quickadd.workout-form` | Pick template → opens `plan.log` | `workouts`, `sets` | `POST /api/workouts` |
| `quickadd.save-btn` | "Save" (per form) | Inline validation, success toast | — |
| `quickadd.cancel-btn` | "Cancel" | Close sheet | — |

## 5. Shared UI building blocks

| Component | File | Used by |
|---|---|---|
| `Ring` (progress ring, animated once) | `components/charts/Ring.tsx` | readiness, daily fuel |
| `Sparkline` | `components/charts/Sparkline.tsx` | HRV, RHR |
| `BarsMini` (7-day bars) | `components/charts/BarsMini.tsx` | sleep, steps |
| `Card` / `GlassCard` / `StatCard` | `components/ui/` | every card |
| `Headline` (big sentence + subline) | `components/ui/Headline.tsx` | top of every page |
| `EmptyState`, `Skeleton`, `Toast` | `components/ui/` | every data surface |
| `ConfirmDialog` | `components/ui/ConfirmDialog.tsx` | deletes, demo toggle, apply targets |

## 6. API routes

| Route | Methods | Used by (ID) |
|---|---|---|
| `/api/auth/login`, `/api/auth/logout` | POST | `login.submit-btn`, `settings.signout-btn` |
| `/api/settings` | GET, PUT | theme, targets, goals, start date |
| `/api/summary` | GET `?date=` | all page loaders (one call per page) |
| `/api/weights`, `/api/measurements`, `/api/steps`, `/api/recovery` | GET, POST, PUT, DELETE | `quickadd.*` forms, charts |
| `/api/meals`, `/api/saved-foods` | GET, POST, PUT, DELETE | `nutrition.*`, `quickadd.meal-form` |
| `/api/workouts` | GET, POST, PUT, DELETE | `plan.log.*` |
| `/api/demo/enable`, `/api/demo/disable` | POST | `settings.demo-switch` |
| `/api/export`, `/api/import` | GET, POST | `settings.export-btn`, `settings.import-btn` |
| `/api/whoop/connect`, `/callback`, `/sync` | GET, GET, POST | **Phase 2** — `sources.whoop-connect-btn` |

## 7. Theme architecture

- `<html data-theme="glass|calm|editorial|night">`. Tokens in `styles/tokens.css`; per-theme overrides in `styles/themes/*.css`.
- Components never contain color or font literals — only tokens/classes. To restyle a theme, edit only its file.
- Per-theme switches that components read through tokens: `--surface-blur` (0 for Editorial/Night), `--card-radius`, `--font-display`, `--font-body`, `--font-mono`, `--bg-image` (photo / gradient / none), `--bg-overlay`.
- `Background.tsx` reads `--bg-image`; the owner's photo lives in `public/backgrounds/`.

## 8. Data flow

`Page (server component) → /api/summary or direct db query → props → client cards`. Mutations: `Quick-add form → POST /api/... → revalidate path → toast`. Demo mode: a fixed demo clock in `lib/dates.ts` replaces "today" so demo data always looks current; real mode uses the real date.

## 9. "Where do I change X?" cheat sheet

| I want to change… | Go to |
|---|---|
| Colors, fonts, radii of one theme | `styles/themes/<theme>.css` |
| Spacing / type scale across all themes | `styles/tokens.css` |
| The wording of a headline | `lib/headline.ts` |
| How readiness is computed | `lib/readiness.ts` |
| The 12-month phases, check-in dates, glide path | `lib/plan-model.ts` (+ Settings → Goals) |
| The Upper/Lower exercises | `data/templates.ts` (or Plan → This Week → Edit template) |
| Demo numbers | `data/demo/` |
| A card's layout | `components/<page>/<Card>.tsx` (find via its `data-ui` ID above) |
| Nav items / order | `components/shell/Sidebar.tsx` and `TabBar.tsx` |
| Which fields a quick-add form has | `components/quickadd/<X>Form.tsx` + its API route |
| Database fields | `db/schema.ts` + a migration |
| Background photo | `public/backgrounds/` + `Background.tsx` |
