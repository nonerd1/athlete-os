# Athlete OS: Design Tooling Brief

Updated Dec 19, 2026. Read the whole file before writing UI code.

## Project context
- Personal training dashboard for 2027. **A website only (no native app)**, used in a browser on Mac and iPhone. An iPhone Home Screen / Lock Screen widget comes later (Phase 3, via the Scriptable app).
- Stack: Next.js (React) + small backend + Turso, hosted on Vercel.
- Visual direction: glass tiles, four switchable themes: **Glass, Calm, Editorial, Night**.
- Data: Whoop (typed in by hand until Phase 2); steps, smart-scale weight/body fat and meals typed in by hand. Units: pounds, miles, inches.
- Goal: gain muscle while getting lean (athletic, not shredded). Beginner lifter, 4 days/week.
- Build and finalize styles on demo data first, then switch to real data.

## Use these

### 1. Impeccable (github.com/pbakaus/impeccable) — main design tool
README checked on Dec 19, 2026: current, supports Claude Code.
**Installed** as a pinned git submodule (`vendor/impeccable`, engine 0.1.51) linked into `.claude/skills/impeccable` with `npx impeccable link --source=vendor/impeccable --providers=claude` (the normal `npx impeccable install` download host was blocked in the cloud session). The design hook (runs after every Edit/Write) is in `.claude/settings.json`.
- Fresh clone: `git clone --recursive`, or `git submodule update --init` after cloning.
- Update: `git submodule update --remote vendor/impeccable`, rerun the `link` command, commit.
- `/impeccable init` once → writes `PRODUCT.md` (who it's for, constraints).
- `DESIGN.md` → the visual system (see section 2 below).
- While building: `shape` (plan UX before code), `typeset`, `layout`.
- Review after each page: `critique` (UX score) and `audit` (accessibility, performance, theming, responsive; P0–P3 findings).
- Finish: `polish`, `harden` (edge cases, overflow), `adapt` (Mac vs iPhone), `onboard` (empty states).
- `npx impeccable detect src/` as a check before a phase is called done.
- Do not use live mode on the deployed site.

### 2. `DESIGN.md` — single source of truth for styling
One `DESIGN.md` in the repo root (the file Impeccable reads) with a shared section (type scale, spacing, radius, motion, tile anatomy) and one section per theme: color palette (surface, text, accent, positive/negative, recovery green/yellow/red), font pairing, tile style (blur, border, shadow), chart colors, background treatment.
Implementation rule: themes are applied through CSS variables only. `styles/tokens.css` and `styles/themes/*.css` must match `DESIGN.md`.

### 3. `dataviz` skill
Use it before writing any chart or choosing chart colors. Charts must stay legible in all four themes, including Night and the two light themes.

## Do not use
- **`frontend-design` / `frontend-design-ultimate` skill** — the owner considers it outdated. Do not load it or follow its archetypes.
- **Magic UI** — animation-heavy; the site uses small micro-interactions only.
- **Awwwards-mcp** — not needed; the reference reel is the inspiration.
- Taste Skill, Hallmark, Open Design, LibreUIUX-Claude-Code, overnight/quota tools.

## Working rules
1. Build on demo data first. Do not wire Whoop until the four themes are approved.
2. Every new component is checked in all four themes before it is done.
3. Cards use one shared `Tile` component driven by tokens.
4. Mac and iPhone are both first-class: design each card for 390 px, then expand for the Mac.
5. Pounds, miles and inches everywhere.
6. Keep the widget in mind: today's recovery, session and steps should be available as one small summary later.
7. Do not install a new design tool without telling the owner what it adds.
