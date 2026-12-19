import { daysOfWeek, diffDays, WEEKDAY_KEYS, weekdayIndex, type ISODate } from "./dates";
import type { Template, Workout } from "./types";

export function templateForDate(templates: Template[], date: ISODate): Template | null {
  const key = WEEKDAY_KEYS[weekdayIndex(date)];
  return templates.find((t) => t.weekday === key) ?? null;
}

export function plannedSets(t: Template): number {
  return t.exercises.reduce((s, e) => s + e.sets, 0);
}

export interface WeekVolume {
  done: number;
  plannedWeek: number;
  /** Planned sets on days before today, plus today's if today is logged. */
  plannedToDate: number;
  sessionsDone: number;
  sessionsPlanned: number;
  status: "on track" | "behind";
}

/** Working sets logged this week (Mon–Sun) against the template. 1RM tests are not volume. */
export function weekVolume(templates: Template[], workouts: Workout[], date: ISODate): WeekVolume {
  const days = daysOfWeek(date);
  const inWeek = workouts.filter((w) => w.kind === "session" && days.includes(w.date) && diffDays(w.date, date) >= 0);
  const done = inWeek.reduce((s, w) => s + w.sets.length, 0);
  const todayLogged = inWeek.some((w) => w.date === date);

  let plannedWeek = 0;
  let plannedToDate = 0;
  let sessionsPlanned = 0;
  for (const d of days) {
    const t = templateForDate(templates, d);
    if (!t) continue;
    sessionsPlanned += 1;
    const n = plannedSets(t);
    plannedWeek += n;
    const offset = diffDays(d, date);
    if (offset > 0 || (offset === 0 && todayLogged)) plannedToDate += n;
  }

  // Allow a 10% shortfall before calling it behind.
  const status = done >= Math.floor(plannedToDate * 0.9) ? "on track" : "behind";
  return { done, plannedWeek, plannedToDate, sessionsDone: new Set(inWeek.map((w) => w.date)).size, sessionsPlanned, status };
}
