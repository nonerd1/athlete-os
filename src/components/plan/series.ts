import { dateRange, PLAN_START, type ISODate } from "@/lib/dates";
import { bestEstimate, topSet } from "@/lib/one-rep-max";
import { glidePath } from "@/lib/plan-model";
import { trendSeries } from "@/lib/trend";
import type { Dataset, MainLift } from "@/lib/types";

export function glideSeries(from: ISODate, to: ISODate) {
  return dateRange(from, to).map((date) => ({ date, value: glidePath(date) }));
}

export function weightSeries(data: Dataset, to: ISODate) {
  return {
    daily: data.weights.map((w) => ({ date: w.date, value: w.lb })),
    trend: trendSeries(data.weights, PLAN_START, to).map((t) => ({ date: t.date, value: t.trend })),
  };
}

/** Estimated 1RM per session (Epley, ≤12 reps) and true 1RM test results for one lift. */
export function liftSeries(data: Dataset, lift: MainLift) {
  const est: { date: ISODate; value: number | null }[] = [];
  const tests: { date: ISODate; value: number | null }[] = [];
  for (const w of data.workouts) {
    const sets = w.sets.filter((s) => s.exerciseId === lift);
    if (sets.length === 0) continue;
    if (w.kind === "1rm_test") {
      const top = topSet(sets);
      if (top) tests.push({ date: w.date, value: top.weightLb });
    } else {
      est.push({ date: w.date, value: bestEstimate(sets) });
    }
  }
  return { est, tests };
}
