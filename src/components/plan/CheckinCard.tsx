"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Tile } from "@/components/ui/Tile";
import { addDays, formatShort, type ISODate } from "@/lib/dates";
import { checkinStatus, type CheckinTarget } from "@/lib/plan-model";
import { formatIn, formatLb, formatPct } from "@/lib/units";
import type { Checkin } from "@/lib/types";
import { RecordCheckinDialog } from "./RecordCheckinDialog";

export function CheckinCard({ target, checkin, today, waistGoal }: { target: CheckinTarget; checkin: Checkin | undefined; today: ISODate; waistGoal: number | null }) {
  const [open, setOpen] = useState(false);
  const actual = checkin?.actual ?? null;
  const status = checkinStatus(target.date, today, actual != null);
  const opens = addDays(target.date, -7);
  const rows: [string, string, string][] = [
    ["Weight", target.weightRange ?? "—", actual?.weightLb != null ? formatLb(actual.weightLb) : "—"],
    ["Body fat", target.bfRange ?? "—", actual?.bfPct != null ? formatPct(actual.bfPct) : "—"],
    ["Waist", waistGoal != null ? formatIn(waistGoal) : "Set after first measurement", actual?.waistIn != null ? formatIn(actual.waistIn) : "—"],
    ["Key lifts", "Set after the 1RM tests", "—"],
  ];
  return (
    <Tile data-ui={`plan.year.checkin-card-${target.id}`} aria-labelledby={`ci-${target.id}`} className="flex flex-col">
      <header className="mb-2 flex items-center justify-between gap-2">
        <h3 id={`ci-${target.id}`} className="t-heading">{target.label}</h3>
        <StatusPill status={status} />
      </header>
      <p className="text-[length:var(--text-sm)] text-ink-2">{target.note}</p>
      <table className="mt-3 w-full text-[length:var(--text-sm)]">
        <thead>
          <tr className="text-left text-[length:var(--text-xs)] text-ink-3">
            <th className="py-1 font-normal"><span className="sr-only">Measure</span></th>
            <th className="py-1 font-normal">Target</th>
            <th className="py-1 text-right font-normal">Actual</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, t, a]) => (
            <tr key={k} className="border-t border-line align-top">
              <th scope="row" className="whitespace-nowrap py-2 pr-3 text-left font-normal text-ink-2">{k}</th>
              <td className="py-2 pr-2 text-ink">{t}</td>
              <td className="py-2 text-right tabular-nums text-ink">{a}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto pt-4">
        {status === "done" ? null : status === "upcoming" ? (
          <>
            <button type="button" className="btn btn-secondary btn-sm" disabled aria-describedby={`ci-${target.id}-opens`} data-ui="plan.year.record-checkin-btn" data-checkin={target.id}>
              Record check-in
            </button>
            <p id={`ci-${target.id}-opens`} className="field-hint mt-1">Opens {formatShort(opens)}</p>
          </>
        ) : (
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpen(true)} data-ui="plan.year.record-checkin-btn" data-checkin={target.id}>
            Record check-in
          </button>
        )}
      </div>
      <RecordCheckinDialog open={open} onOpenChange={setOpen} target={target} />
    </Tile>
  );
}

function StatusPill({ status }: { status: ReturnType<typeof checkinStatus> }) {
  if (status === "done") return <span className="pill pill-positive"><Check size={14} aria-hidden /> Done</span>;
  if (status === "due") return <span className="pill pill-warning">Due</span>;
  if (status === "missed") return <span className="pill pill-warning">Not recorded</span>;
  return <span className="pill">Upcoming</span>;
}
