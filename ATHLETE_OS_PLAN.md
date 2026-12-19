# Athlete OS — Finalized Training Plan (2027)

Status: **FINAL** (agreed Dec 18, 2026). Change only with the owner's say-so.
Assumed start date: **Jan 1, 2027** (confirm).

## 1. About the athlete (starting point)
- Height: 5'9" | Bodyweight: 180 lb
- Body fat: ~23-25% (a GUESS — re-measure in week 1; DEXA or consistent scale + tape)
- Approx. composition: ~43 lb fat, ~137 lb lean mass
- Experience: beginner (< 1 year lifting)
- Lifts: untested (baseline test in weeks 1-2)
- Availability: at least 4 days/week, 60-90 min per session
- Injuries / movements to avoid: none stated
- Units: **pounds and miles** (inches for measurements)
- Devices: **Whoop** (recovery, sleep, HRV, resting HR, strain), **Google Fit** (steps)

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
- Lifts: test bench, squat, deadlift, overhead press in weeks 1-2; set targets after
- Protein: ~160 g/day (habit target)
- Calories: calibrated from food logs after 2-3 weeks (do not guess)

## 5. Training
- 4 days/week, 60-90 min
- Recommended split: **Upper / Lower** (each muscle twice/week) — best fit for max muscle while lean
- Progressive overload: add reps, then weight; log every set

## 6. Tracking habits
- Weigh daily, waist weekly, progress photos monthly (optional)
- Log meals as closely as possible (typing; quick "log a meal" box)
- Whoop: sleep, HRV, resting HR, recovery, strain
- Google Fit: steps

## 7. Product decisions made so far (Athlete OS)
Full detail lives in `WEBSITE_PLAN.md` (what/why) and `WEBSITE_STRUCTURE.md` (where things are).
- Personal tool, for the owner only. Website only; the iPhone Home Screen widget is out of scope for now.
- Devices: Mac laptop + iPhone (responsive, installable PWA). Hosted online, private, single-password login.
- Stack: React app (Next.js) with a small backend + hosted database.
- Navigation: tabs (bottom bar on iPhone, sidebar on Mac).
- Views: Recovery (home), Nutrition, 12-Month Plan (with weekly schedule, workout log, progress), Sources (Whoop, steps, manual), Settings. "Brain" knowledge graph and "Ask coach" are DROPPED for v1.
- Whoop: typed in by hand first; live Whoop sync in Phase 2. Steps: typed by hand (Google Fit is being retired and the owner uses an iPhone).
- Background: the owner's own photo (gradient placeholder until supplied).
- Start with demo data (anchored to Tue Mar 9, 2027); switch to real data once styling is approved.
- Build phases: P0 design lock -> P1 real data -> P2 Whoop live -> P3 extras (USDA food search, photos).
- Visual style from the reference reel: plain-language headlines, frosted-glass cards, moody background, 4 themes: **Glass, Calm, Editorial, Night**
- Reference reel: the "Athlete Operating System" dashboard (triathlon-focused) — we keep its look, replace the triathlon content with strength/physique content
