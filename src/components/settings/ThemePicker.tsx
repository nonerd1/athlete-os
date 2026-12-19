"use client";

import { clsx } from "clsx";
import { Check } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { useStore } from "@/lib/store";
import { THEMES } from "@/lib/types";

const BLURB: Record<string, string> = {
  glass: "Frosted panels over your photo",
  calm: "Soft, light and warm",
  editorial: "Paper, rules and a serif",
  night: "Near-black, flat, no blur",
};

/** Each swatch renders in its own theme: the tokens apply to any element with data-theme. */
export function ThemePicker({ className }: { className?: string }) {
  const { settings, setTheme } = useStore();
  return (
    <Tile data-ui="settings.theme-section" aria-labelledby="theme-title" className={className}>
      <TileHeader id="theme-title" title="Theme" />
      <div role="radiogroup" aria-labelledby="theme-title" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {THEMES.map((t) => {
          const on = settings.theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setTheme(t.id)}
              data-ui={`settings.theme-section.${t.id}`}
              className={clsx("group overflow-hidden rounded-[var(--radius-md)] border text-left transition-colors duration-[var(--dur-fast)]", on ? "border-[var(--accent)] ring-2 ring-[var(--accent)]" : "border-line hover:border-[var(--line-strong)]")}
            >
              <div data-theme={t.id} className="theme-swatch relative flex h-24 flex-col justify-end gap-1 p-3">
                <span className="swatch-panel flex items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1">
                  <span className="t-swatch-display text-ink">72%</span>
                  <span className="inline-block h-1.5 w-8 rounded-full" style={{ background: "var(--band-green)" }} />
                  <span className="ml-auto inline-block size-3 rounded-full" style={{ background: "var(--accent)" }} />
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 px-3 py-2">
                <span>
                  <span className="block font-semibold text-ink">{t.label}</span>
                  <span className="block text-[length:var(--text-xs)] text-ink-2">{BLURB[t.id]}</span>
                </span>
                {on ? <Check size={16} aria-hidden className="mt-1 shrink-0 text-ink" /> : null}
              </div>
            </button>
          );
        })}
      </div>
    </Tile>
  );
}
