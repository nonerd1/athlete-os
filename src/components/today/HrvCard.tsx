import { Tile, TileHeader } from "@/components/ui/Tile";
import { Sparkline } from "@/components/charts/Sparkline";
import type { TodaySummary } from "@/lib/summary";
import { BASELINE_MIN_DAYS } from "@/lib/recovery";
import { formatDelta } from "@/lib/units";

export function HrvCard({ s }: { s: TodaySummary }) {
  const v = s.recovery?.hrvMs ?? null;
  const avg = s.hrvAverage;
  const delta = v != null && avg != null ? v - avg : null;
  return (
    <Tile data-ui="today.hrv-card" aria-labelledby="hrv-title" className="col-span-2 lg:col-span-4">
      <TileHeader
        id="hrv-title"
        title="HRV"
        meta={delta != null ? <span className={delta >= 0 ? "pill pill-positive" : "pill pill-warning"}>{formatDelta(delta, 0)} ms vs average</span> : null}
      />
      <p className="t-stat">
        {v ?? "—"}
        <span className="ml-1 text-[length:var(--text-md)] text-ink-2">ms</span>
      </p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
        {avg != null ? `30-day average ${Math.round(avg)} ms` : `Average shows after ${BASELINE_MIN_DAYS} logged days (${s.baselineCount} so far)`}
      </p>
      <div className="mt-4">
        <Sparkline values={s.last14.map((d) => d?.hrvMs ?? null)} reference={avg} label={`HRV over the last 14 days. Today ${v ?? "not logged"} ms.`} />
        <p className="mt-1 flex justify-between text-[length:var(--text-label)] text-ink-3" aria-hidden><span>14 days ago</span><span>Today</span></p>
      </div>
    </Tile>
  );
}
