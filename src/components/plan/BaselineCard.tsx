"use client";

import Link from "next/link";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { useStore } from "@/lib/store";
import { addDays, formatWithWeekday, WEEK_ONE_START } from "@/lib/dates";
import { topSet } from "@/lib/one-rep-max";
import { formatIn, formatLb, formatLiftLb, formatPct } from "@/lib/units";
import { MAIN_LIFTS } from "@/lib/types";

/** Week 1-2 results: true 1RM tests and the first measurements. */
export function BaselineCard({ className }: { className?: string }) {
  const { data } = useStore();
  const quick = useQuickAdd();
  const end = addDays(WEEK_ONE_START, 13);
  const tests = data.workouts.filter((w) => w.kind === "1rm_test" && w.date <= end);
  const firstWaist = data.measurements.find((m) => m.waistIn != null);
  const firstBf = data.measurements.find((m) => m.bfPct != null);
  const firstWeight = data.weights[0];

  return (
    <Tile data-ui="plan.progress.baseline-card" aria-labelledby="baseline-title" className={className}>
      <TileHeader
        id="baseline-title"
        title="Baseline · weeks 1–2"
        meta={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => quick.open("measure")} data-ui="plan.progress.log-measure-btn">Log measurement</button>
            <Link href="/train?tab=log&new=1&template=1rm" className="btn btn-secondary btn-sm" data-ui="plan.progress.log-1rm-btn">Log a 1RM test</Link>
          </>
        }
      />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:grid-cols-7">
        {MAIN_LIFTS.map((l) => {
          const w = tests.find((t) => t.sets.some((s) => s.exerciseId === l.id));
          const top = w ? topSet(w.sets.filter((s) => s.exerciseId === l.id)) : null;
          return (
            <div key={l.id}>
              <dt className="text-[length:var(--text-sm)] text-ink-2">{l.label}</dt>
              <dd className="t-sub tabular-nums">{top ? formatLiftLb(top.weightLb) : "Not tested"}</dd>
              {w ? <dd className="text-[length:var(--text-xs)] text-ink-3">{formatWithWeekday(w.date)}</dd> : null}
            </div>
          );
        })}
        <div>
          <dt className="text-[length:var(--text-sm)] text-ink-2">Start weight</dt>
          <dd className="t-sub tabular-nums">{firstWeight ? formatLb(firstWeight.lb) : "—"}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--text-sm)] text-ink-2">Waist</dt>
          <dd className="t-sub tabular-nums">{firstWaist?.waistIn != null ? formatIn(firstWaist.waistIn) : "—"}</dd>
        </div>
        <div>
          <dt className="text-[length:var(--text-sm)] text-ink-2">Body fat</dt>
          <dd className="t-sub tabular-nums">{firstBf?.bfPct != null ? formatPct(firstBf.bfPct) : "—"}</dd>
        </div>
      </dl>
    </Tile>
  );
}
