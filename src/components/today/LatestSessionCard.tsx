"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { useStore } from "@/lib/store";
import { formatWithWeekday } from "@/lib/dates";
import type { TodaySummary } from "@/lib/summary";

export function LatestSessionCard({ s }: { s: TodaySummary }) {
  const { data } = useStore();
  const l = s.latest;
  if (!l) {
    return (
      <section className="tile col-span-2 lg:col-span-4" data-ui="today.latest-session-card" aria-labelledby="latest-title">
        <h2 className="t-label mb-4" id="latest-title">Latest session</h2>
        <EmptyState title="No workouts yet" body="After a session, enter your sets from the Whoop app in Train → Log." action={<Link className="btn btn-secondary" href="/train?tab=log">Open the log</Link>} />
      </section>
    );
  }
  const exName = l.top ? data.exercises.find((e) => e.id === l.top!.exerciseId)?.name : null;
  return (
    <Link href={`/train?tab=log&workout=${l.workout.id}`} className="tile col-span-2 lg:col-span-4" data-ui="today.latest-session-card" aria-label={`Latest session: ${l.workout.name}, ${formatWithWeekday(l.workout.date)}. Open in the log.`}>
      <header className="mb-4 flex min-h-6 items-center justify-between gap-3">
        <h2 className="t-label">Latest session</h2>
        {l.isPR && (
          <span className="pill pill-positive">
            <Trophy size={14} aria-hidden /> New best
          </span>
        )}
      </header>
      <p className="t-heading">{l.workout.name}</p>
      <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
        {formatWithWeekday(l.workout.date)} · {l.workout.sets.length} sets{l.workout.durationMin ? ` · ${l.workout.durationMin} min` : ""}
      </p>
      {l.top && exName && (
        <p className="mt-4 text-[length:var(--text-sm)]">
          <span className="text-ink-3">Top set </span>
          <span className="font-semibold text-ink">
            {exName} {l.top.weightLb > 0 ? `${l.top.weightLb} lb × ${l.top.reps}` : `${l.top.reps} reps`}
          </span>
        </p>
      )}
    </Link>
  );
}
