import { addDays, diffDays, type ISODate } from "./dates";
import { mean, round } from "./stats";
import type { WeightEntry } from "./types";

/** Plan pace from ATHLETE_OS_PLAN.md: lose 0.4-0.5 lb per week. */
export const TARGET_RATE = { min: -0.5, max: -0.4 };

/**
 * 7-day trend weight: the mean of every weigh-in in the 7 calendar days ending
 * on `date`. Null when there is no weigh-in in that window.
 */
export function trendWeight(weights: WeightEntry[], date: ISODate): number | null {
  const window = weights.filter((w) => {
    const d = diffDays(w.date, date);
    return d >= 0 && d < 7;
  });
  const m = mean(window.map((w) => w.lb));
  return m == null ? null : round(m, 1);
}

export function trendSeries(weights: WeightEntry[], from: ISODate, to: ISODate): { date: ISODate; trend: number | null }[] {
  const out: { date: ISODate; trend: number | null }[] = [];
  for (let d = from; diffDays(d, to) >= 0; d = addDays(d, 1)) {
    out.push({ date: d, trend: trendWeight(weights, d) });
  }
  return out;
}

/**
 * Weekly rate (lb/week): least-squares slope of every weigh-in in the 14 days
 * ending on `date`, times 7. A fitted line is far less jumpy than comparing two
 * averages. Needs at least 7 weigh-ins spread over 7+ days.
 */
export function weeklyRate(weights: WeightEntry[], date: ISODate, windowDays = 14): number | null {
  const pts = weights
    .map((w) => ({ x: -diffDays(w.date, date), y: w.lb }))
    .filter((p) => p.x <= 0 && p.x > -windowDays);
  if (pts.length < 7) return null;
  const xs = pts.map((p) => p.x);
  if (Math.max(...xs) - Math.min(...xs) < 7) return null;
  const mx = mean(xs)!;
  const my = mean(pts.map((p) => p.y))!;
  let num = 0;
  let den = 0;
  for (const p of pts) {
    num += (p.x - mx) * (p.y - my);
    den += (p.x - mx) ** 2;
  }
  return round((num / den) * 7, 2);
}

export type PaceStatus = "on pace" | "faster than plan" | "slower than plan" | "gaining";

/**
 * Compares a weekly rate with the target band. A 0.1 lb/week margin either side
 * still counts as on pace, because daily scale noise is larger than that.
 */
export function paceStatus(rate: number, target = TARGET_RATE, margin = 0.1): PaceStatus {
  if (rate > 0) return "gaining";
  if (rate < target.min - margin) return "faster than plan";
  if (rate > target.max + margin) return "slower than plan";
  return "on pace";
}

export function latestWeight(weights: WeightEntry[], onOrBefore: ISODate): WeightEntry | null {
  let best: WeightEntry | null = null;
  for (const w of weights) {
    if (diffDays(w.date, onOrBefore) < 0) continue;
    if (!best || diffDays(best.date, w.date) > 0) best = w;
  }
  return best;
}
