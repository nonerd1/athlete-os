# Athlete OS: Design Tooling Brief for Claude Code

Paste or reference this file at the start of a Claude Code session. It lists the design resources to use for the Athlete OS frontend, what to skip, and how to apply them. Read the whole file before writing UI code.

## Project context

- Personal training dashboard for 2027, used on iPhone and Mac. An iPhone widget comes later.
- Stack: React frontend with a backend.
- Visual direction: glass tiles, with four switchable themes: **Glass, Calm, Editorial, Night**.
- Data: Whoop and Google Fit (steps). Meals are logged by hand. Units are pounds and miles.
- Goal: gain maximum muscle while staying lean (athletic, not shredded). Beginner lifter, training at least 4 days per week.
- Plan: build and finalize styles on dummy data first, then switch to real data.

## Use these (in this order)

### 1. `frontend-design` skill (Claude's built-in)
Use it as the base for every UI task. It is free and already available, so start here before adding anything else.

### 2. DESIGN.md, one file per theme
DESIGN.md is a plain-text format that describes a visual style (colors, typography, spacing and so on) so an AI tool can reproduce it consistently.

Create these files and treat them as the single source of truth for styling:

- `design/glass.DESIGN.md`
- `design/calm.DESIGN.md`
- `design/editorial.DESIGN.md`
- `design/night.DESIGN.md`

Each file should define: color palette (surface, text, accent, positive/negative), type scale and font pairing, spacing and radius scale, tile style (blur, border, shadow), chart colors, and motion rules.

Implementation rule: themes are applied through CSS variables or design tokens only. Components never hardcode colors, so switching a theme means swapping one token set.

### 3. Impeccable (github.com/pbakaus/impeccable)
A collection of design-refinement skills that gives the agent a professional designer's vocabulary for polishing. Use it as the polish pass after a screen works: spacing, hierarchy, typography, consistency across all four themes.

Verify its README and install instructions before installing. This brief was written from third-party summaries, not from the repo itself.

### 4. `dataviz` skill (Claude's built-in)
Use it before writing any chart code or choosing chart colors. This app is mostly charts and stat tiles (lifts, bodyweight, steps, recovery), so chart quality matters more than extra UI libraries. Charts must stay legible in all four themes, including Night.

## Optional (add only if the UI feels flat)

- **Magic UI**: copy-and-paste animated React components. Use for a few accents, not across the whole app.
- **Awwwards-mcp**: pulls design references from award-winning sites. Use during exploration, for example when looking for dashboard or fitness inspiration.

## Skip for this project

- Taste Skill and Hallmark overlap with Impeccable. Pick one polish tool.
- Open Design and LibreUIUX-Claude-Code are large and would bloat a personal project.
- Overnight and quota tools (sleepytoken, claude-overnight, claude-warmup) are not relevant to building the app.
- gstack's `/review` and `/qa` may be worth revisiting later, once real Whoop and Google Fit data is flowing and correctness matters more than looks.

## Working rules for Claude Code

1. Build on dummy data first. Do not wire Whoop or Google Fit until the four themes are approved.
2. One theme at a time is not enough: every new component must be checked in all four themes before it is considered done.
3. Tiles use a shared tile component driven by tokens, so glass, calm, editorial and night variants come from the same code.
4. Mobile first. The primary device is an iPhone, then Mac.
5. Show weight in pounds and distance in miles everywhere.
6. Keep the widget in mind: structure data so a small summary (today's training, steps, recovery) can be exposed later without a rewrite.
7. Do not install a new design tool without telling me what it adds that the current set does not.

## Open items (not researched yet)

- Whoop API and Google Fit integration libraries or repos.
- Backend choice and data model.
- iPhone widget approach.
