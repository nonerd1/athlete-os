"use client";

import { Tile, TileHeader } from "@/components/ui/Tile";

import { EmptyState } from "@/components/ui/EmptyState";
import { useStore } from "@/lib/store";
import { formatWithWeekday } from "@/lib/dates";
import type { TodaySummary } from "@/lib/summary";

export function VolumeCard({ s }: { s: TodaySummary }) {
  const { settings } = useStore();
  const v = s.volume;
  if (s.today < settings.weekOneStart) {
    return (
      <Tile data-ui="today.volume-card" aria-labelledby="volume-title" className="col-span-2 lg:col-span-4">
        <TileHeader id="volume-title" title="Weekly volume" />
        <EmptyState title={`Training starts ${formatWithWeekday(settings.weekOneStart)}`} body={`Week 1 plans ${v.plannedWeek} working sets over ${v.sessionsPlanned} sessions. This card tracks them against the week.`} />
      </Tile>
    );
  }
  const pctDone = v.plannedWeek ? (v.done / v.plannedWeek) * 100 : 0;
  const pctPlanned = v.plannedWeek ? (v.plannedToDate / v.plannedWeek) * 100 : 0;
  return (
    <Tile data-ui="today.volume-card" aria-labelledby="volume-title" className="col-span-2 lg:col-span-4">
      <TileHeader
        id="volume-title"
        title="Weekly volume"
        meta={<span className={v.status === "on track" ? "pill pill-positive" : "pill pill-warning"}>{v.status === "on track" ? "On track" : "Behind"}</span>}
      />
      <p className="t-stat">
        {v.done}
        <span className="ml-1 text-[length:var(--text-md)] text-ink-2">of {v.plannedWeek} sets</span>
      </p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
        {v.plannedToDate} planned by today · {v.sessionsDone} of {v.sessionsPlanned} sessions
      </p>
      <div className="relative mt-5 h-2 w-full rounded-full" style={{ background: "var(--chart-muted)" }} role="img" aria-label={`${v.done} of ${v.plannedWeek} sets done this week; ${v.plannedToDate} planned by today.`}>
        <div className="h-full rounded-full" style={{ width: `${pctDone}%`, background: "var(--chart-1)" }} />
        <div className="absolute -top-1 h-4 w-0.5 rounded-full" style={{ left: `calc(${pctPlanned}% - 1px)`, background: "var(--chart-reference)" }} aria-hidden />
      </div>
      <p className="mt-2 text-[length:var(--text-label)] text-ink-3" aria-hidden>Marker = planned by today</p>
    </Tile>
  );
}
