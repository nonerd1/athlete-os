"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";
import { BarsMini } from "@/components/charts/BarsMini";
import { useStore } from "@/lib/store";
import { formatSleep } from "@/lib/recovery";
import { addDays, formatWithWeekday, WEEKDAY_SHORT, weekdayIndex } from "@/lib/dates";
import type { TodaySummary } from "@/lib/summary";

export function SleepCard({ s }: { s: TodaySummary }) {
  const { settings } = useStore();
  const v = s.recovery?.sleepMinutes ?? null;
  const values = s.last7.map((d) => d?.sleepMinutes ?? null);
  const dates = s.last7.map((_, i) => addDays(s.today, i - 6));
  return (
    <Tile data-ui="today.sleep-card" aria-labelledby="sleep-title" className="col-span-2 lg:col-span-4">
      <TileHeader id="sleep-title" title="Sleep" meta={<span className="pill">Goal {formatSleep(settings.sleepGoalMin)}</span>} />
      <p className="t-stat">{v == null ? "—" : formatSleep(v)}</p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">Last night, from Whoop</p>
      <div className="mt-4">
        <BarsMini
          values={values}
          goal={settings.sleepGoalMin}
          labels={dates.map((d) => WEEKDAY_SHORT[weekdayIndex(d)].slice(0, 1))}
          titles={dates.map((d, i) => `${formatWithWeekday(d)}: ${values[i] == null ? "not logged" : formatSleep(values[i]!)}`)}
          label={`Sleep over the last 7 nights: ${values.map((x) => (x == null ? "not logged" : formatSleep(x))).join(", ")}. Goal ${formatSleep(settings.sleepGoalMin)}.`}
        />
      </div>
    </Tile>
  );
}
