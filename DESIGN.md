---
name: Athlete OS
description: A private training dashboard that answers in a sentence. One structure, four themes.
colors:
  glass-ground: "#0c131c"
  glass-ink: "#f3f5f7"
  glass-ink-muted: "#bcc6d1"
  glass-ink-faint: "#93a0ae"
  warm-white-accent: "#ece6da"
  accent-ink: "#111820"
  focus-blue: "#9fc8ff"
  band-green: "#3ccf72"
  band-yellow: "#f2c53d"
  band-red: "#ff6153"
  chart-blue: "#4a9cf2"
  chart-orange: "#e76624"
  chart-teal: "#00a888"
  calm-ground: "#eef0e8"
  calm-card: "#fffdf9"
  sage-accent: "#2f6b57"
  editorial-paper: "#f4efe4"
  editorial-ink: "#1a1814"
  oxblood-accent: "#7c2d20"
  night-ground: "#050506"
  night-surface: "#0e0f11"
  amber-accent: "#f2b84b"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  display-mobile:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  stat:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 560
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  heading:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 560
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  subheading:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "0.1em"
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.25rem"
  2xl: "1.5rem"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  tap: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.warm-white-accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  button-secondary:
    textColor: "{colors.glass-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  tile:
    rounded: "{rounded.2xl}"
    padding: "1.25rem"
  input:
    textColor: "{colors.glass-ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.75rem"
  pill:
    rounded: "{rounded.pill}"
    padding: "0 0.5rem"
    height: "1.5rem"
---

# Design System: Athlete OS

## Overview
**Creative North Star: "The Sentence First"**

Every page opens with one sentence, set large, that says what matters right now: "Recovery is strong. Whoop recovery is 72%." The cards below are proof, not the message. The site is used by one person, mostly glanced at on an iPhone in the morning and reviewed on a Mac at a desk, so the headline must read in two seconds and every number must be tappable to log.

The four themes are one structure with different materials. **Glass** (default) puts the owner's photo under a dark tint with frosted glass on the few surfaces that float (headline panel, navigation, sheets). **Calm** is a pale sage-to-sand ground with warm white cards. **Editorial** is warm paper with hairline rules, a Bodoni headline and no boxes. **Night** is near-black, flat, with thin borders and no blur. A theme changes color, type, radius, shadow and background. It never changes layout, content or behavior.

Rejected: walls of equal stat tiles with no sentence, neon accents, gradient text, decorative glass on every card, and animation for its own sake.

**Key Characteristics:**
- A plain-language headline on every page; on Today its first words take the Whoop band color.
- A bento grid of quiet cards (12 columns at ≥1024 px, 2 columns on iPhone).
- Tabular numerals everywhere numbers sit in columns.
- Whoop's green / yellow / red only for recovery state; chart hues only for data.
- Micro motion only: 120–150 ms transitions, one 560 ms ring fill on load.

## Colors
A dark, cool slate ground with one warm-white accent; color is reserved for meaning.

### Primary
- **Warm White** (#ece6da, Glass): primary buttons, the active nav item and active segmented choice. Ink on it is #111820. Each theme has its own accent: Sage (#2f6b57, Calm), Oxblood (#7c2d20, Editorial), Amber (#f2b84b, Night).

### Neutral
- **Slate Ground** (#0c131c): the page behind the photo overlay; also the browser `theme-color`.
- **Ink** (#f3f5f7), **Muted Ink** (#bcc6d1), **Faint Ink** (#93a0ae): primary text, supporting text, captions and axis labels. Light themes invert this ramp (Calm ink #1d2621, Editorial ink #1a1814).
- Card fills are translucent slate (`rgb(17 25 34 / 0.8)`) with 12% white hairlines in Glass; solid #fffdf9 in Calm, transparent with a top rule in Editorial, #0e0f11 in Night.

### Status and data
- **Recovery bands**: green #3ccf72 (67–100), yellow #f2c53d (34–66), red #ff6153 (0–33). Light themes use darker steps (Calm #1f8a4c / #b58300 / #c8402f).
- **Positive / warning / negative** (#4bd47e / #f2c53d / #ff7a6e) appear only in pills and messages, always with a word.
- **Chart series** in fixed order: blue #4a9cf2, orange #e76624, teal #00a888 (dark themes); Calm #2f6db0 / #c85f2b / #1d8a70; Editorial #2c64a8 / #c2502e / #178a6c. All three palettes pass the dataviz validator (lightness band, chroma floor, colorblind separation, contrast). Reference and plan lines use muted ink (#bcc6d1), dashed.

### Named Rules
**The Band Owns Green Rule.** Green, yellow and red mean Whoop recovery state, or positive / warning / negative status with a label beside them. They never decorate, and they never mark a chart series.

**The Text Stays Ink Rule.** Values, labels and legends are set in ink tokens, never in a series color. A colored dot or line beside the text carries identity.

## Typography
**Display / Body Fonts:** each theme has its own self-hosted pair. Glass uses Archivo for both, at a 112% width axis for the display. Calm uses Figtree. Editorial uses Bodoni Moda (optical size axis) for display and Libre Franklin for body. Night uses Red Hat Display with Red Hat Text. There is no monospace face; numbers use tabular figures.

### Hierarchy
- **Display** (560, 2.125rem on iPhone / 3.25rem at ≥1024 px, 1.08, −0.025em, balanced wrap): the page headline only.
- **Stat** (560, 2.5rem / 2.75rem, line-height 1, −0.02em, tabular): the one number on a card, with its unit set smaller in muted ink.
- **Heading** (560, 1.5rem, 1.25): card and section titles, session names, dialog titles.
- **Subheading** (600, 1.0625rem, 1.25): section names inside a page, empty-state titles, check-in figures.
- **Body** (400, 0.9375rem, 1.5; small text 0.8125rem): everything else. Body copy wraps with `text-wrap: pretty`.
- **Label** (650, 0.6875rem, uppercase, 0.1em tracking): metric-card titles (HRV, Sleep, Steps). Editorial sets these as small caps. Nothing else is uppercase.

## Layout
- **Mac (≥1024 px):** 15rem sidebar (Today, Train, Nutrition, Plan, then Settings at the bottom); content max 80rem with 2rem side padding; a 12-column grid with 1rem gaps. The theme switcher sits in the header.
- **Tablet (768–1023 px):** the sidebar collapses to a 4.5rem icon rail.
- **iPhone (<768 px):** a bottom tab bar (4rem plus the safe area), 1rem side padding, a 2-column grid that packs half-width cards densely; the gear icon in the header opens Settings.
- **Rhythm:** a 4 px grid. Cards pad 1.25rem; the headline panel pads 1.5rem (iPhone) / 2rem (Mac). Every control is at least 44 px tall (`--tap`).
- The + button floats bottom-right above the tab bar on iPhone and at the page corner on Mac.

## Elevation & Depth
Depth comes from the background layer and translucency, not stacked shadows.

**Shadow Vocabulary**
- Card (Glass): `0 1px 0 rgb(255 255 255 / 0.04) inset, 0 12px 32px -16px rgb(0 0 0 / 0.6)`.
- Card (Calm): `0 1px 2px rgb(40 50 40 / 0.05), 0 8px 24px -12px rgb(40 50 40 / 0.14)`.
- Sheet / toast (Glass): `0 -8px 40px -12px rgb(0 0 0 / 0.7)`.
- Editorial and Night cards have no shadow; Editorial separates cards with a 1 px ink rule on top.

**The Three Panes Rule.** Only the headline panel, the navigation and sheets use `backdrop-filter` (22px blur, 140% saturation, Glass only), each with a solid fallback for `prefers-reduced-transparency` and for browsers without the effect. Blur is never animated.

**The One Glow Rule.** Only the recovery ring on Today glows, tinted by its band.

## Shapes
Soft, generous corners in Glass and Calm (cards 1.5rem, inputs 0.75rem, buttons and pills fully round). Night tightens cards to 1rem. Editorial is square: no radius on cards, pills or segmented controls, and hairline rules instead of boxes. Bars in charts have a 4 px rounded data end; lines are 2 px, reference lines are 1.5 px dashed.

## Components
- **Headline panel**: the signature component. A frosted panel holds the sentence (lead + number), a subline of 2–3 facts separated by slashes, the next action, and an aside (the recovery ring on Today, the date picker on Nutrition).
- **Recovery ring**: 14 px stroke on a faint track, filled once on load in 560 ms (skipped with reduced motion), band-colored, with its number, a band pill and a "What is this?" popover.
- **Tile**: the single card used everywhere. A label or heading row on top with an optional pill or action on the right, one stat or list, then a caption. Linked tiles (Body, Latest session) are whole-card links with a hover tint.
- **Buttons**: pill shape, 44 px tall, 0.8125rem semibold. Primary = accent fill; secondary = faint fill + hairline; ghost = text only; danger = negative tint. Hover brightens the fill (120 ms); press scales to 0.98; disabled drops to 50% opacity with a visible reason next to it.
- **Inputs**: 44 px, 16 px text (no iOS zoom), faint fill, hairline border that strengthens on hover; focus = 2 px focus-blue outline; errors set a negative border and a message underneath. Unit suffixes (lb, kcal, g) sit inside the right edge.
- **Segmented control**: sub-tabs and the theme switcher; the active item takes the accent fill.
- **Sheet**: bottom sheet on iPhone, centered dialog on Mac; title, optional description, close button, scrolling body, footer actions.
- **Pill**: 1.5rem status chip; neutral by default, tinted for positive / warning / negative, always with words.
- **Charts**: lazy-loaded line/dot charts on one axis with a recessive grid, legend only for 2+ series, a tooltip on hover and a "Show as table" view.

## Do's and Don'ts
### Do:
- **Do** open every page with a headline sentence from `lib/headline.ts`.
- **Do** use tokens (`var(--ink-2)`, `var(--chart-1)`) for every color, size and radius; the only literal colors are the `theme-color` values in `layout.tsx`, which must exist before CSS loads.
- **Do** keep transitions at 120–150 ms and honor `prefers-reduced-motion`.
- **Do** label demo data and placeholders on screen.
- **Do** put the title of a card first and its meta (date, phase, "Today's session") underneath.

### Don't:
- **Don't** put an uppercase label above a heading (an eyebrow); labels title metric cards only.
- **Don't** add blur to more than the three panes, or animate `backdrop-filter`.
- **Don't** use band colors or status colors for chart series or decoration.
- **Don't** use gradient text, side stripes on cards, or emoji as icons; icons are Lucide at 16 / 20 / 24 px.
- **Don't** show kg or km anywhere.
