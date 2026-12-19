"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";
import { BarsMini } from "@/components/charts/BarsMini";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { useStore } from "@/lib/store";
import { formatWithWeekday, WEEKDAY_SHORT, weekdayIndex } from "@/lib/dates";
import { formatMiles, formatSteps } from "@/lib/units";
import type { TodaySummary } from "@/lib/summary";

export function StepsCard({ s }: { s: TodaySummary }) {
  const { settings } = useStore();
  const { open } = useQuickAdd();
  const today = s.steps7[s.steps7.length - 1].steps;
  return (
    <Tile data-ui="today.steps-card" aria-labelledby="steps-title" className="col-span-2 lg:col-span-4">
      <TileHeader
        id="steps-title"
        title="Steps"
        meta={
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => open("steps")} data-ui="today.steps-add-btn">
            Add steps
          </button>
        }
      />
      <p className="t-stat">{today == null ? "—" : formatSteps(today)}</p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
        {today == null ? "Not logged today" : `About ${formatMiles(today)} (estimate) · goal ${formatSteps(settings.stepsGoal)}`}
      </p>
      <div className="mt-4">
        <BarsMini
          values={s.steps7.map((x) => x.steps)}
          goal={settings.stepsGoal}
          labels={s.steps7.map((x) => WEEKDAY_SHORT[weekdayIndex(x.date)].slice(0, 1))}
          titles={s.steps7.map((x) => `${formatWithWeekday(x.date)}: ${x.steps == null ? "not logged" : formatSteps(x.steps)}`)}
          label={`Steps over the last 7 days: ${s.steps7.map((x) => (x.steps == null ? "not logged" : formatSteps(x.steps))).join(", ")}.`}
        />
      </div>
    </Tile>
  );
}
