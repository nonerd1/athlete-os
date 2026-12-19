/**
 * Derived numbers for the Today page, computed from the dataset (never typed
 * into JSX). The same summary will feed the Phase 3 widget endpoint.
 */
import { addDays, dateRange, diffDays, formatShort, planWeek, startOfWeek, type ISODate } from "./dates";
import { todayHeadline, type Headline } from "./headline";
import { lastNDays, trailingMedian } from "./recovery";
import { latestWeight, paceStatus, trendWeight, weeklyRate, type PaceStatus } from "./trend";
import { glidePath, daysUntil } from "./plan-model";
import { templateForDate, weekVolume, type WeekVolume } from "./volume";
import { bestEstimate, topSet } from "./one-rep-max";
import type { Dataset, MeasurementEntry, RecoveryDay, Settings, Template, Workout, WorkoutSet } from "./types";

export interface TodaySummary {
  today: ISODate;
  week: number | null;
  headline: Headline;
  recovery: RecoveryDay | null;
  hrvAverage: number | null;
  rhrAverage: number | null;
  baselineCount: number;
  last14: (RecoveryDay | null)[];
  last7: (RecoveryDay | null)[];
  session: Template | null;
  sessionLogged: Workout | null;
  volume: WeekVolume;
  latest: { workout: Workout; top: WorkoutSet | null; isPR: boolean } | null;
  steps7: { date: ISODate; steps: number | null }[];
  body: {
    trend: number | null;
    latest: number | null;
    rate: number | null;
    pace: PaceStatus | null;
    plan: number | null;
    waist: MeasurementEntry | null;
    bf: MeasurementEntry | null;
  };
  daysToDeadline: number;
  lastWeek: {
    from: ISODate;
    to: ISODate;
    trendChange: number | null;
    proteinDaysHit: number;
    daysLogged: number;
    sessionsDone: number;
    sessionsPlanned: number;
  };
}

function latestMeasure(list: MeasurementEntry[], today: ISODate, pick: (m: MeasurementEntry) => number | null) {
  return [...list].filter((m) => pick(m) != null && diffDays(m.date, today) >= 0).sort((a, b) => a.date.localeCompare(b.date)).pop() ?? null;
}

/** Is this workout's best estimated 1RM on a main lift higher than every earlier one (tests included)? */
export function isPersonalRecord(w: Workout, all: Workout[], mainLiftIds: string[]): boolean {
  for (const lift of mainLiftIds) {
    const mine = bestEstimate(w.sets.filter((s) => s.exerciseId === lift));
    if (mine == null) continue;
    const earlier = all.filter((x) => x.id !== w.id && diffDays(x.date, w.date) > 0);
    const prev = bestEstimate(earlier.flatMap((x) => x.sets.filter((s) => s.exerciseId === lift)));
    if (prev != null && mine > prev) return true;
  }
  return false;
}

export function todaySummary(d: Dataset, s: Settings, today: ISODate): TodaySummary {
  const recovery = d.recovery.find((r) => r.date === today) ?? null;
  const hrv = trailingMedian(d.recovery, today, (r) => r.hrvMs);
  const rhr = trailingMedian(d.recovery, today, (r) => r.rhrBpm);
  const session = templateForDate(d.templates, today);
  const sessionLogged = d.workouts.find((w) => w.date === today && w.kind === "session") ?? null;
  const mainLiftIds = d.exercises.filter((e) => e.mainLift).map((e) => e.id);

  const past = d.workouts.filter((w) => diffDays(w.date, today) >= 0 && w.kind === "session");
  const lw = past[past.length - 1] ?? null;
  const latest = lw
    ? {
        workout: lw,
        top: topSet(lw.sets.filter((x) => mainLiftIds.includes(x.exerciseId))) ?? topSet(lw.sets),
        isPR: isPersonalRecord(lw, d.workouts, mainLiftIds),
      }
    : null;

  const stepsBy = new Map(d.steps.map((x) => [x.date, x.steps]));
  const steps7 = dateRange(addDays(today, -6), today).map((date) => ({ date, steps: stepsBy.get(date) ?? null }));

  const rate = weeklyRate(d.weights, today);
  const lwStart = addDays(startOfWeek(today), -7);
  const lwEnd = addDays(lwStart, 6);
  const tStart = trendWeight(d.weights, addDays(lwStart, -1));
  const tEnd = trendWeight(d.weights, lwEnd);
  const lwDays = dateRange(lwStart, lwEnd);
  const proteinByDay = lwDays.map((day) => d.meals.filter((m) => m.date === day).reduce((sum, m) => sum + m.proteinG, 0));
  const lwVolume = weekVolume(d.templates, d.workouts, lwEnd);

  const summary: Omit<TodaySummary, "headline"> = {
    today,
    week: planWeek(today, s.weekOneStart, s.planStart),
    recovery,
    hrvAverage: hrv.value,
    rhrAverage: rhr.value,
    baselineCount: hrv.count,
    last14: lastNDays(d.recovery, today, 14),
    last7: lastNDays(d.recovery, today, 7),
    session,
    sessionLogged,
    volume: weekVolume(d.templates, d.workouts, today),
    latest,
    steps7,
    body: {
      trend: trendWeight(d.weights, today),
      latest: latestWeight(d.weights, today)?.lb ?? null,
      rate,
      pace: rate == null ? null : paceStatus(rate),
      plan: glidePath(today),
      waist: latestMeasure(d.measurements, today, (m) => m.waistIn),
      bf: latestMeasure(d.measurements, today, (m) => m.bfPct),
    },
    daysToDeadline: daysUntil(today),
    lastWeek: {
      from: lwStart,
      to: lwEnd,
      trendChange: tStart != null && tEnd != null ? Math.round((tEnd - tStart) * 10) / 10 : null,
      proteinDaysHit: proteinByDay.filter((p) => p >= s.targets.proteinG).length,
      daysLogged: proteinByDay.filter((p) => p > 0).length,
      sessionsDone: lwVolume.sessionsDone,
      sessionsPlanned: lwVolume.sessionsPlanned,
    },
  };

  const headline = todayHeadline({
    recoveryPct: recovery?.recoveryPct ?? null,
    hrvMs: recovery?.hrvMs ?? null,
    hrvAverage: hrv.value,
    sleepMinutes: recovery?.sleepMinutes ?? null,
    sessionName: session?.name ?? null,
    sessionLogged: !!sessionLogged,
  });
  return { ...summary, headline };
}

export const rangeLabel = (from: ISODate, to: ISODate) => `${formatShort(from)}–${formatShort(to).replace(/^[A-Za-z]+ /, (m) => (from.slice(5, 7) === to.slice(5, 7) ? "" : m))}`;
