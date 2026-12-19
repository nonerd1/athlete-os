"use client";

import { useState } from "react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { useStore } from "@/lib/store";
import { carbsTarget } from "@/lib/nutrition";
import { formatInt } from "@/lib/units";
import { TargetsDialog } from "./TargetsDialog";

export function TargetsCard({ className }: { className?: string }) {
  const { settings } = useStore();
  const t = settings.targets;
  const [open, setOpen] = useState(false);
  const rows = [
    ["Calories", `${formatInt(t.kcal)} kcal`, t.kcalIsPlaceholder ? "Placeholder until calibrated" : null],
    ["Protein", `${t.proteinG} g`, null],
    ["Fat floor", `${t.fatFloorG} g`, null],
    ["Carbs", `${carbsTarget(t)} g`, "The rest of the calories"],
  ] as const;
  return (
    <Tile data-ui="nutrition.targets-card" aria-labelledby="targets-title" className={className}>
      <TileHeader
        id="targets-title"
        title="Targets"
        meta={
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpen(true)} data-ui="nutrition.targets-edit-btn">
            Edit targets
          </button>
        }
      />
      <dl className="divide-y divide-[var(--line)]">
        {rows.map(([k, v, note]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 py-2">
            <dt className="text-ink-2">
              {k}
              {note ? <span className="block text-[length:var(--text-xs)] text-ink-3">{note}</span> : null}
            </dt>
            <dd className="font-semibold tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <TargetsDialog open={open} onOpenChange={setOpen} />
    </Tile>
  );
}
