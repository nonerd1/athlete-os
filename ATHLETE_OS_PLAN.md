# Athlete OS — Finalized Training Plan (2027)

Status: **FINAL** (agreed Dec 18, 2026; updated Dec 19, 2026). Change only with the owner's say-so.
Start date: **Fri Jan 1, 2027 (confirmed).** Jan 1-3 are kickoff days (baseline measurements). **Week 1 = Mon Jan 4, 2027.**

## 1. About the athlete (starting point)
- Height: 5'9" | Bodyweight: 180 lb
- Body fat: ~23-25% (a GUESS — re-measure in week 1 with the smart scale + tape; always measure the same way)
- Approx. composition: ~43 lb fat, ~137 lb lean mass
- Experience: beginner (< 1 year lifting)
- Lifts: untested (true 1-rep-max test in weeks 1-2, see section 5.1)
- Availability: at least 4 days/week, 60-90 min per session
- Injuries / movements to avoid: none stated
- Units: **pounds and miles** (inches for measurements)
- Devices:
  - **Whoop** (recovery, sleep, HRV, resting HR, strain). Worn again since Dec 2026. Workouts are also recorded in the Whoop app.
  - **Smart scale** (from Jan 1, 2027): weight and body-fat estimate. Numbers are **typed into the website by hand**.
  - **Steps:** typed in by hand.

## 2. Main goal
Over 12 months, go from ~180 lb at ~24% body fat to a lean, athletic build at ~14% body fat (abs starting to show) while gaining muscle and keeping lifts strong. "Athletic, not shredded."

- First deadline (beach season): **end of Q2 = June 30, 2027**
- Pace: SLOW — about 0.4-0.5 lb/week scale loss (about 250 kcal/day below maintenance). Chosen to protect energy for lifting.
- Honest caveat: at the slow pace, June 30 = leaner, abs starting to show (not fully visible). Sharpest look = Q3.

## 3. Quarterly roadmap and check-ins
| Quarter | Months | Focus | Targets at check-in | Check-in date |
|---|---|---|---|---|
| Q1 | Jan-Mar | Learn lifts, test baselines, calibrate calories, start small deficit | Baselines recorded, calories calibrated, waist measured | Mar 31 |
| Q2 | Apr-Jun | Beach-season push, same slow pace, harder lifting | ~167-169 lb at ~15-16% BF, abs starting to show | **Jun 30 (deadline)** |
| Q3 | Jul-Sep | Finish the lean-out, then hold | ~165 lb at ~14% BF | Sep 30 |
| Q4 | Oct-Dec | Lean gain (small surplus) | ~170 lb, BF still mid-teens | Dec 31 (sets 2028 plan) |

## 4. Supporting goals
- Waist: measure at navel in week 1, then aim ~4-5 in smaller (exact number set after first measurement)
- Lifts: true 1RM test of bench, squat, deadlift, overhead press in weeks 1-2; set targets after; re-test at each quarterly check-in
- Protein: ~160 g/day (habit target)
- Calories: calibrated from food logs after 2-3 weeks (do not guess)

## 5. Training
- 4 days/week, 60-90 min
- Recommended split: **Upper / Lower** (each muscle twice/week) — best fit for max muscle while lean
- Progressive overload: add reps, then weight; log every set
- Workouts are recorded during the session in the **Whoop app**, then **entered into the website afterwards** (the website log is an after-the-fact record, not a live tracker)

### 5.1 True 1RM test (weeks 1-2) — general guidance, not medical advice
- Two lifts per session (e.g. squat + bench one day, deadlift + overhead press another). Ask a gym trainer to watch form and spot if possible.
- Warm-up ladder: empty bar x 10 → ~50% of your guess x 5 → ~70% x 3 → ~80% x 1 → ~90% x 1.
- Then singles, adding 5-10 lb each, 3-5 min rest. Stop when a rep slows a lot or form breaks. The max is the last **clean** rep.
- Squat inside a rack with safety bars set; bench with a spotter or safety bars.
- Beginner maxes rise fast, so re-test at each check-in. Between tests, the app estimates 1RM from normal logged sets.

## 6. Tracking habits
- Weigh daily on the smart scale (type the number in), waist weekly, progress photos monthly (optional, outside the app for now)
- Log meals as closely as possible (typing; quick "log a meal" box); mark a day "fully logged" when complete
- Whoop: recovery %, sleep, HRV, resting HR, strain (typed in by hand until Phase 2)
- Steps: typed in by hand

## 7. Product decisions made so far (Athlete OS)
Full detail lives in `WEBSITE_PLAN.md` (what/why) and `WEBSITE_STRUCTURE.md` (where things are).
- Personal tool, for the owner only. **A website only — no native app.** It is used in a browser on the Mac and on the iPhone, and can be saved to the iPhone Home Screen as a website shortcut.
- **iPhone Home Screen + Lock Screen widget: later phase**, built with the free Scriptable app reading a small summary from the website (Apple only lets apps make widgets).
- Hosted online, private, single-password login (password can be changed in Settings).
- Stack: Next.js (React) with a small backend + Turso database, hosted on Vercel.
- Navigation: **Today · Train · Nutrition · Plan** (bottom bar on iPhone, sidebar on Mac) + Settings.
- Headline recovery number = **Whoop Recovery %** (typed in by hand until Phase 2). No home-made readiness formula.
- Steps, weight, body fat: typed in by hand.
- Background: the owner's own photo (gradient placeholder until supplied).
- Start with demo data (anchored to Tue Mar 9, 2027, kept separate from real data); switch to real data once styling is approved.
- Build phases: P0 design lock -> P1 real data -> P2 Whoop live -> P3 widget -> P4 extras (USDA food search, photos).
- Visual style from the reference reel: plain-language headlines, frosted-glass cards, moody background, 4 themes: **Glass, Calm, Editorial, Night**. "Brain" and "Ask coach" are dropped.
