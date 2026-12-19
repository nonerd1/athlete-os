import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { TodaySummary } from "@/lib/summary";
import { TARGET_RATE } from "@/lib/trend";
import { formatDelta, formatIn, formatLb, formatOne, formatPct } from "@/lib/units";

export function BodySnapshotCard({ s }: { s: TodaySummary }) {
  const b = s.body;
  const vsPlan = b.trend != null && b.plan != null ? b.trend - b.plan : null;
  const RateIcon = b.rate == null ? Minus : b.rate < 0 ? ArrowDownRight : ArrowUpRight;
  return (
    <Link href="/plan?tab=progress" className="tile col-span-2 lg:col-span-5" data-ui="today.body-card" aria-label="Body snapshot. Open progress charts.">
      <header className="mb-4 flex min-h-6 items-center justify-between gap-3">
        <h2 className="t-label">Body</h2>
        {b.pace && <span className={b.pace === "on pace" ? "pill pill-positive" : "pill pill-warning"}>{b.pace === "on pace" ? "On pace" : b.pace.charAt(0).toUpperCase() + b.pace.slice(1)}</span>}
      </header>
      {b.trend == null ? (
        <p className="text-ink-2">Weigh in to see your trend. Use + → Weight.</p>
      ) : (
        <>
          <p className="t-stat">
            {formatOne(b.trend)}
            <span className="ml-1 text-[length:var(--text-md)] text-ink-2">lb trend</span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[length:var(--text-sm)] text-ink-2">
            <RateIcon size={16} aria-hidden />
            {b.rate == null ? "Rate shows after a week of weigh-ins" : `${formatDelta(b.rate)} lb/week · target ${Math.abs(TARGET_RATE.max)}–${Math.abs(TARGET_RATE.min)} down`}
          </p>
          <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-[length:var(--text-sm)]">
            <div>
              <dt className="text-ink-3">vs plan</dt>
              <dd className="mt-0.5 font-semibold">{vsPlan == null ? "—" : `${formatDelta(vsPlan)} lb`}</dd>
            </div>
            <div>
              <dt className="text-ink-3">Waist</dt>
              <dd className="mt-0.5 font-semibold">{b.waist?.waistIn != null ? formatIn(b.waist.waistIn) : "—"}</dd>
            </div>
            <div>
              <dt className="text-ink-3">Body fat</dt>
              <dd className="mt-0.5 font-semibold">{b.bf?.bfPct != null ? formatPct(b.bf.bfPct) : "—"}</dd>
            </div>
          </dl>
          {b.latest != null && <p className="mt-3 text-[length:var(--text-xs)] text-ink-3">Last weigh-in {formatLb(b.latest)}. Trend = 7-day average.</p>}
        </>
      )}
    </Link>
  );
}
