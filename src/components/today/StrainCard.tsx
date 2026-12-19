import { Tile, TileHeader } from "@/components/ui/Tile";
import type { TodaySummary } from "@/lib/summary";

export function StrainCard({ s }: { s: TodaySummary }) {
  const v = s.recovery?.strain ?? null;
  return (
    <Tile data-ui="today.strain-card" aria-labelledby="strain-title" className="col-span-1 lg:col-span-3">
      <TileHeader id="strain-title" title="Strain" />
      <p className="t-stat">
        {v == null ? "—" : v.toFixed(1)}
        <span className="ml-1 text-[length:var(--text-md)] text-ink-2">/ 21</span>
      </p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">{v == null ? "Not logged today" : "Whoop strain so far today"}</p>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "var(--chart-muted)" }} aria-hidden>
        <div className="h-full rounded-full" style={{ width: `${((v ?? 0) / 21) * 100}%`, background: "var(--chart-1)" }} />
      </div>
    </Tile>
  );
}
