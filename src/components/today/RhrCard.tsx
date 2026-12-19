import { Tile, TileHeader } from "@/components/ui/Tile";
import { Sparkline } from "@/components/charts/Sparkline";
import type { TodaySummary } from "@/lib/summary";
import { formatDelta } from "@/lib/units";

export function RhrCard({ s }: { s: TodaySummary }) {
  const v = s.recovery?.rhrBpm ?? null;
  const avg = s.rhrAverage;
  const delta = v != null && avg != null ? v - avg : null;
  return (
    <Tile data-ui="today.rhr-card" aria-labelledby="rhr-title" className="col-span-1 lg:col-span-3">
      <TileHeader id="rhr-title" title="Resting HR" />
      <p className="t-stat">
        {v ?? "—"}
        <span className="ml-1 text-[length:var(--text-md)] text-ink-2">bpm</span>
      </p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
        {delta != null ? `${formatDelta(delta, 0)} vs your ${Math.round(avg!)} average` : "Average shows after 7 days"}
      </p>
      <div className="mt-4">
        <Sparkline values={s.last14.map((d) => d?.rhrBpm ?? null)} height={36} label={`Resting heart rate over 14 days. Today ${v ?? "not logged"}.`} />
      </div>
    </Tile>
  );
}
