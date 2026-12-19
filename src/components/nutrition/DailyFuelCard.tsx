"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";
import { Ring } from "@/components/charts/Ring";
import { carbsTarget } from "@/lib/nutrition";
import { formatInt } from "@/lib/units";
import type { Macros, Targets } from "@/lib/types";
import { MacroBar } from "./MacroBar";

export function DailyFuelCard({ totals, targets, className }: { totals: Macros; targets: Targets; className?: string }) {
  const left = targets.kcal - Math.round(totals.kcal);
  return (
    <Tile data-ui="nutrition.daily-ring" aria-labelledby="fuel-title" className={className}>
      <TileHeader id="fuel-title" title="Daily fuel" meta={targets.kcalIsPlaceholder ? <span className="pill">Placeholder target</span> : null} />
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <Ring value={totals.kcal} max={targets.kcal} size={160} stroke={12} color="var(--chart-1)" label={`${Math.round(totals.kcal)} of ${targets.kcal} calories`}>
          <span className="t-heading tabular-nums">{formatInt(Math.round(totals.kcal))}</span>
          <span className="text-[length:var(--text-xs)] text-ink-2">of {formatInt(targets.kcal)} kcal</span>
        </Ring>
        <div className="flex w-full flex-col gap-4">
          <p className="text-[length:var(--text-sm)] text-ink-2">
            {left >= 0 ? `${formatInt(left)} kcal left` : `${formatInt(-left)} kcal over`}
          </p>
          <MacroBar label="Protein" value={totals.proteinG} target={targets.proteinG} color="var(--chart-1)" />
          <MacroBar label="Carbs" value={totals.carbsG} target={carbsTarget(targets)} color="var(--chart-2)" />
          <MacroBar label="Fat" value={totals.fatG} target={targets.fatFloorG} color="var(--chart-3)" note="floor" />
        </div>
      </div>
    </Tile>
  );
}
