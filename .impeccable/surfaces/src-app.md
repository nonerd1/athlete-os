---
version: 1
slug: "src-app"
primary_target: "src/app"
related_targets: []
---

# Surface brief: Athlete OS app (all authenticated pages)

Scope: Today, Train, Nutrition, Plan, Settings, Login, Quick-add. Mode: Operate.
Audience/job: the owner checks today's state and types in numbers on iPhone; reviews progress on Mac.
Constraints: see PRODUCT.md and WEBSITE_PLAN.md section 5. Four themes on one structure.

## Direction contract

THESIS: A personal operating system that answers in a sentence. Each page leads with one plain-language headline set large, with the proof in a quiet bento grid below. It refuses the category default of a wall of equal stat tiles with no sentence and a neon accent.

OWN-WORLD: Glass: the owner's photo under a dark tinted overlay, frosted panels only on the headline panel, nav and sheets; the other cards are semi-opaque slate; one warm-white accent; Whoop's green/yellow/red only for recovery state. Calm: pale sage-to-sand ground, warm white cards, soft shadows. Editorial: warm paper, hairline rules, Bodoni headline, no glass. Night: near-black, flat, thin borders, no blur. Type: Archivo (Glass), Figtree (Calm), Bodoni Moda + Libre Franklin (Editorial), Red Hat (Night). Tabular numerals everywhere.

STORY: The owner opens the site, reads the headline (recovered? what's today's session?), glances at the cards for proof, taps + to log a number, and sees the headline and cards update.

FIRST VIEWPORT: Header with page name, date and week, demo pill and theme switch. Then the headline panel: a two-line sentence at display size on the left and the recovery ring on the right (Mac), or stacked with the ring under the sentence (iPhone), and the next action beside it. Below: today's session and the key cards in a 12-column bento grid. The + button sits bottom-right (Mac) or above the tab bar (iPhone).

FORM: Operate dashboard; seed: none (pinned) — "big plain-language headline per page, frosted-glass cards, moody background, calm premium look, theme switcher" and WEBSITE_PLAN.md 5.3's four-theme table.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature move: the sentence headline whose recovery word and ring are colored by today's Whoop band, filling once on load.
Open decisions: background photo (placeholder until supplied).
