import { Tile, TileHeader } from "@/components/ui/Tile";
import type { TodaySummary } from "@/lib/summary";
import { yearFraction } from "@/lib/plan-model";

export function CountdownCard({ s }: { s: TodaySummary }) {
  const d = s.daysToDeadline;
  const deadline = yearFraction("2027-06-30") * 100;
  const now = yearFraction(s.today) * 100;
  return (
    <Tile data-ui="today.countdown-card" aria-labelledby="countdown-title" className="col-span-2 lg:col-span-3">
      <TileHeader id="countdown-title" title="Beach check-in" />
      <p className="t-stat">{d >= 0 ? d : 0}</p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">{d > 0 ? "days to June 30" : d === 0 ? "It's June 30" : "June 30 has passed"}</p>
      <div className="relative mt-4 h-1.5 rounded-full" style={{ background: "var(--chart-muted)" }} aria-hidden>
        <div className="h-full rounded-full" style={{ width: `${Math.min(now, deadline)}%`, background: "var(--chart-1)" }} />
        <div className="absolute -top-1 h-3.5 w-0.5 rounded-full" style={{ left: `${deadline}%`, background: "var(--ink)" }} />
      </div>
      <p className="mt-2 flex justify-between text-[length:var(--text-label)] text-ink-3" aria-hidden><span>Jan</span><span>Jun 30</span><span>Dec</span></p>
    </Tile>
  );
}
