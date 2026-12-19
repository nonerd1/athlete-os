"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { diffDays, formatShort, type ISODate, type WeekdayKey } from "@/lib/dates";
import { plannedSets } from "@/lib/volume";
import { REST_DAY_NOTES } from "@/data/templates";
import type { Template, Workout } from "@/lib/types";

type Status = "logged" | "today" | "planned" | "missed" | "rest" | "before";

export function DayCard({ date, dayKey, dayLabel, template, workout, test, today }: {
  date: ISODate;
  dayKey: WeekdayKey;
  dayLabel: string;
  template: Template | null;
  workout: Workout | null;
  test: Workout | null;
  today: ISODate;
}) {
  const { data, settings } = useStore();
  const offset = diffDays(date, today); // > 0 means the day is in the past
  const isToday = offset === 0;
  const before = date < settings.weekOneStart;
  const status: Status = workout ? "logged" : !template ? "rest" : isToday ? "today" : before ? "before" : offset > 0 ? "missed" : "planned";
  const name = (id: string) => data.exercises.find((e) => e.id === id)?.name ?? id;

  return (
    <li
      data-ui={`train.week.day-card-${dayKey}`}
      aria-current={isToday ? "date" : undefined}
      className={clsx("tile flex flex-col", isToday && "ring-2 ring-[var(--accent)]")}
    >
      <header className="flex items-start justify-between gap-2">
        <h3 className="t-heading">{workout?.name ?? template?.name ?? "Rest day"}</h3>
        <span className="mt-1 shrink-0"><StatusPill status={status} /></span>
      </header>
      <p className="mt-1 text-[length:var(--text-sm)] font-semibold text-ink-2">
        {dayLabel}, {formatShort(date)}
      </p>
      {template ? (
        <ul className="mt-3 flex flex-col gap-1 text-[length:var(--text-sm)] text-ink-2">
          {template.exercises.map((e) => (
            <li key={e.exerciseId} className="flex justify-between gap-2">
              <span>{name(e.exerciseId)}</span>
              <span className="shrink-0 tabular-nums text-ink-3">{e.sets}×</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[length:var(--text-sm)] text-ink-2">{REST_DAY_NOTES[dayKey] ?? "No session planned."}</p>
      )}
      {test ? <p className="mt-3 text-[length:var(--text-sm)] text-ink-2">1RM test logged</p> : null}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {template && workout ? (
          <Link href={`/train?tab=log&workout=${workout.id}`} className="btn btn-secondary btn-sm" data-ui={`train.week.day-log-btn-${dayKey}`}>
            View · {workout.sets.length} of {plannedSets(template)} sets
          </Link>
        ) : template && offset >= 0 ? (
          <Link
            href={`/train?tab=log&new=1&template=${template.id}&date=${date}`}
            className={clsx("btn btn-sm", isToday ? "btn-primary" : "btn-secondary")}
            data-ui={`train.week.day-log-btn-${dayKey}`}
          >
            Log this workout
          </Link>
        ) : template ? (
          <span className="text-[length:var(--text-sm)] text-ink-3">Log it after you train</span>
        ) : null}
      </div>
    </li>
  );
}

function StatusPill({ status }: { status: Status }) {
  switch (status) {
    case "logged":
      return <span className="pill pill-positive"><Check size={14} aria-hidden /> Logged</span>;
    case "today":
      return <span className="pill">Today</span>;
    case "before":
      return <span className="pill">Before week 1</span>;
    case "missed":
      return <span className="pill pill-warning">Not logged</span>;
    case "planned":
      return <span className="pill">Planned</span>;
    default:
      return <span className="pill">Rest</span>;
  }
}
