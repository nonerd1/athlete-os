"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";
import { BarsMini } from "@/components/charts/BarsMini";
import { useStore } from "@/lib/store";
import { addDays, formatWithWeekday, WEEKDAY_SHORT, weekdayIndex } from "@/lib/dates";
import { dayTotals } from "@/lib/nutrition";

const DAYS = 14;

export function ProteinDaysChart({ className }: { className?: string }) {
  const { data, settings, today } = useStore();
  const target = settings.targets.proteinG;
  const dates = Array.from({ length: DAYS }, (_, i) => addDays(today, i - (DAYS - 1)));
  const values = dates.map((d) => {
    const t = dayTotals(data.meals, d);
    return t.count === 0 ? null : Math.round(t.proteinG);
  });
  const hit = values.filter((v) => v != null && v >= target).length;
  const logged = values.filter((v) => v != null).length;
  return (
    <Tile data-ui="nutrition.protein-days-chart" aria-labelledby="protein-title" className={className}>
      <TileHeader id="protein-title" title="Protein days" meta={<span className="text-[length:var(--text-sm)] text-ink-2">Goal {target} g</span>} />
      <p className="t-stat tabular-nums">
        {hit}
        <span className="ml-1 text-[length:var(--text-base)] font-normal text-ink-2">of {logged} logged days hit</span>
      </p>
      <p className="mb-4 mt-1 text-[length:var(--text-sm)] text-ink-2">Last {DAYS} days</p>
      <BarsMini
        values={values}
        labels={dates.map((d) => WEEKDAY_SHORT[weekdayIndex(d)].charAt(0))}
        titles={dates.map((d, i) => `${formatWithWeekday(d)}: ${values[i] == null ? "not logged" : `${values[i]} g`}`)}
        goal={target}
        label={`Protein per day for the last ${DAYS} days. ${hit} of ${logged} logged days reached ${target} grams.`}
      />
    </Tile>
  );
}
