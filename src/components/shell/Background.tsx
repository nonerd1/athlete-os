/**
 * Theme-driven background: photo + overlay (Glass), gradient (Calm), plain
 * (Editorial, Night). Reads --bg-image / --bg-overlay from the theme file.
 * The owner's photo replaces /backgrounds/placeholder-glass.svg (see DESIGN.md).
 */
export function Background() {
  return <div aria-hidden data-ui="shell.background" className="app-bg" />;
}
