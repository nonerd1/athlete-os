# Athlete OS — notes for Claude Code

A private **website** (no native app) for one owner, used on Mac and iPhone, to run the 2027 strength + lean-physique plan.

## Planning files (read before changing anything)
- `ATHLETE_OS_PLAN.md` — the training plan and the owner's numbers (do not change without the owner).
- `WEBSITE_PLAN.md` — product decisions, design system, architecture, phases, change log.
- `WEBSITE_STRUCTURE.md` — every route, component, button and API route with its `data-ui` ID.
- `ATHLETE_OS_DESIGN_TOOLS.md` — design tools: Impeccable + dataviz. **Never use the `frontend-design` / `frontend-design-ultimate` skill.**
- `CLAUDE_CODE_PROMPT.md` — the phased build brief and quality bar.
- `DESIGN.md` / `PRODUCT.md` — visual system and product context (written in Phase 0, read by Impeccable).

## Conventions
- `data-ui="<page>.<section>.<element>"` on every meaningful element; Playwright tests use the same IDs. Update `WEBSITE_STRUCTURE.md` in the same change whenever an ID, component, page or route changes.
- Themes: `<html data-theme="glass|calm|editorial|night">`; tokens in `src/styles/tokens.css`, overrides in `src/styles/themes/*.css`, both matching `DESIGN.md`. No color/font/spacing literals in components.
- Demo data comes from `src/data/demo/` and is never written to the database. Demo clock: Tue Mar 9, 2027.
- Week 1 = Mon Jan 4, 2027 (plan starts Fri Jan 1; Jan 1-3 are kickoff days).

## Hard rules
- Never invent facts or numbers about the owner; placeholders are labeled.
- Units: lb, mi, in only.
- No secrets in code; `.env.local` + `.env.example`.
- Glass blur on a few surfaces only, with solid fallbacks; WCAG AA contrast in all themes.
- Micro motion only (<= 150 ms; one-time ring/number <= 600 ms); respect reduced motion. No animation libraries.
- No analytics, trackers or third-party scripts; self-hosted fonts; never log health values.
- No medical claims.

## Commands
- Install: `npm install` (then `git submodule update --init` for Impeccable in `vendor/impeccable`)
- Dev server: `npm run dev` (http://localhost:3000)
- Unit tests: `npm test` · Typecheck: `npm run typecheck` · Lint: `npm run lint`
- Smoke tests + screenshots: `npm run e2e` (builds, serves on :3100, runs `tests/e2e/`); screenshots only: `npm run screenshots` → `screenshots/<iphone|mac>/<theme>/` (git-ignored)
- Design check: `npm run design:check` (static) or `sh .claude/skills/impeccable/scripts/impeccable detect http://localhost:3000/<page>` (rendered)
- Playwright is pinned to the preinstalled Chromium version (1.63.0); do not run `playwright install`.
