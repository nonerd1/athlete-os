"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { useStore } from "@/lib/store";
import type { TodaySummary } from "@/lib/summary";
import { plannedSets } from "@/lib/volume";
import { REST_DAY_NOTES } from "@/data/templates";
import { WEEKDAY_KEYS, weekdayIndex } from "@/lib/dates";

export function TodaySessionCard({ s }: { s: TodaySummary }) {
  const { data } = useStore();
  const name = (id: string) => data.exercises.find((e) => e.id === id)?.name ?? id;
  const t = s.session;
  return (
    <Tile data-ui="today.session-card" aria-labelledby="today-session-title" className="col-span-2 lg:col-span-5 lg:row-span-2">
      <TileHeader
        id="today-session-title"
        title="Today's session"
        meta={t ? <span className="pill">{plannedSets(t)} sets planned</span> : null}
      />
      {t ? (
        <>
          <p className="t-heading">{t.name}</p>
          <ol className="mt-4 divide-y divide-[var(--line)]">
            {t.exercises.map((e) => (
              <li key={e.exerciseId} className="flex items-baseline justify-between gap-3 py-2 text-[length:var(--text-sm)]">
                <span className="text-ink">{name(e.exerciseId)}</span>
                <span className="shrink-0 text-ink-3">
                  {e.sets} × {e.repLow}–{e.repHigh}
                  {data.exercises.find((x) => x.id === e.exerciseId)?.unit === "sec" ? " s" : ""}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {s.sessionLogged ? (
              <span className="pill pill-positive"><Check size={14} aria-hidden /> Logged</span>
            ) : null}
            <Link
              href={s.sessionLogged ? `/train?tab=log&workout=${s.sessionLogged.id}` : `/train?tab=log&new=1&template=${t.id}&date=${s.today}`}
              className="btn btn-primary"
              data-ui="today.session-log-btn"
            >
              {s.sessionLogged ? "View workout" : "Log this workout"}
            </Link>
          </div>
          <p className="field-hint mt-3">Rep ranges come from the starter template. Edit it in Train → This Week.</p>
        </>
      ) : (
        <>
          <p className="t-heading">Rest day</p>
          <p className="mt-2 text-ink-2">{REST_DAY_NOTES[WEEKDAY_KEYS[weekdayIndex(s.today)]] ?? "No session planned."}</p>
          <Link href="/train" className="btn btn-secondary mt-5" data-ui="today.session-log-btn">
            See this week
          </Link>
        </>
      )}
    </Tile>
  );
}
