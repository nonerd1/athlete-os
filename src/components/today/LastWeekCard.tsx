import { Tile, TileHeader } from "@/components/ui/Tile";
import { rangeLabel, type TodaySummary } from "@/lib/summary";
import { formatDelta } from "@/lib/units";

export function LastWeekCard({ s }: { s: TodaySummary }) {
  const w = s.lastWeek;
  const items = [
    { label: "Trend weight", value: w.trendChange == null ? "—" : `${formatDelta(w.trendChange)} lb` },
    { label: "Protein days hit", value: `${w.proteinDaysHit} of ${w.daysLogged || 7}` },
    { label: "Sessions", value: `${w.sessionsDone} of ${w.sessionsPlanned}` },
  ];
  return (
    <Tile data-ui="today.lastweek-card" aria-labelledby="lastweek-title" className="col-span-2 lg:col-span-4">
      <TileHeader id="lastweek-title" title="Last week" meta={<span className="text-[length:var(--text-xs)] text-ink-3">{rangeLabel(w.from, w.to)}</span>} />
      <dl className="grid gap-3">
        {items.map((i) => (
          <div key={i.label} className="flex items-baseline justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
            <dt className="text-[length:var(--text-sm)] text-ink-2">{i.label}</dt>
            <dd className="text-[length:var(--text-lg)] font-semibold">{i.value}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}
