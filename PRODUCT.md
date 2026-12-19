# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS v4 + Radix primitives (shadcn-style components written in-repo) + Lucide + Recharts. Phase 1 adds Drizzle + Turso, hosted on Vercel. Confirmed by the owner in `WEBSITE_PLAN.md`.

## Users
One person: the owner, a beginner lifter (< 1 year) running a 12-month 2027 plan to get from ~180 lb at ~24% body fat to an athletic ~14% while building muscle. Uses the site on a Mac laptop (planning, reviewing progress) and in Safari on an iPhone (typing in the day's numbers after a workout, at a meal, in the morning after reading Whoop). Nobody else ever sees it.

## Product Purpose
A private daily dashboard that turns the plan in `ATHLETE_OS_PLAN.md` into one plain answer per page: how recovered am I, what do I train today, did I hit protein, am I on pace for the June 30, 2027 check-in. Success: the owner logs weight, Whoop numbers, steps, meals and workouts every day with little friction, and every check-in shows target vs actual without spreadsheet work.

## Positioning
Built around one person's written plan, not a generic tracker: the quarterly phases, the June 30 deadline, the glide path, the Upper/Lower template and the calorie calibration are the product. It reads like a calm operating system with a plain-language sentence at the top of every page.

## Operating Context
- Whoop app: recovery %, HRV, resting HR, sleep, strain, and workouts are recorded there first; the owner types the numbers in afterwards (live sync in Phase 2).
- Smart scale (from Jan 1, 2027): weight and body-fat estimate, typed in by hand.
- Steps: typed in by hand. Meals: typed in by hand.
- Workouts are entered after the session, not live.
- Plan starts Fri Jan 1, 2027; week 1 = Mon Jan 4; quarterly check-ins Mar 31, Jun 30, Sep 30, Dec 31.

## Capabilities and Constraints
- Pages: Today, Train (This Week, Log), Nutrition, Plan (Year, Progress), Settings, Login. Quick-add sheet for every log type.
- Four themes on one structure: Glass, Calm, Editorial, Night.
- Units: lb, mi, in only.
- Single password; no other users; no analytics or third-party scripts; health data is sensitive.
- No medical claims; numbers come only from the plan files and the owner's settings.
- A website only (no native app). A Scriptable-based iPhone Home/Lock Screen widget comes in Phase 3.
- OPEN: calorie and fat/carb targets (calibrated after 2-3 weeks of logs).

## Brand Commitments
- Name: Athlete OS.
- Binding reference: the reel in `reference/` for feel only (plain-language headline per page, frosted-glass cards, moody photo background, calm premium look, theme switcher). Its triathlon content, text and brand logos are not reused.
- Background: the owner's own photo (placeholder gradient until supplied).
- Voice: plain, calm, encouraging, never hype. Short sentences: "Recovery is strong. Whoop recovery is 78%."

## Evidence on Hand
- The plan and numbers in `ATHLETE_OS_PLAN.md`.
- Demo data is synthetic, anchored to Tue Mar 9, 2027, and labeled "Demo data" everywhere.
- No real logs exist yet; no background photo yet.

## Product Principles
1. One sentence first: every page opens with the single thing that matters today, then the proof.
2. Logging must be fast on a phone: defaults, last values pre-filled, one sheet for everything.
3. The plan is the product: deadlines, phases and targets are always visible against actuals.
4. Honest numbers: estimates are labeled, missing data is shown as missing, nothing is invented.

## Accessibility & Inclusion
WCAG AA contrast in all four themes, full keyboard navigation, visible focus, reduced motion and reduced transparency respected, 44 px touch targets, text summaries for charts.
