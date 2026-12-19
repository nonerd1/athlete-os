import { addDays, diffDays, type ISODate } from "./dates";
import { median } from "./stats";
import type { RecoveryDay } from "./types";

/**
 * The headline recovery number is Whoop's own Recovery %, typed in by hand.
 * Bands follow Whoop's published colors: green 67-100, yellow 34-66, red 0-33.
 */
export type RecoveryBand = "green" | "yellow" | "red";

export function recoveryBand(pct: number): RecoveryBand {
  if (pct >= 67) return "green";
  if (pct >= 34) return "yellow";
  return "red";
}

export const BAND_LABEL: Record<RecoveryBand, string> = {
  green: "Strong",
  yellow: "On track",
  red: "Low",
};

/** Days of logged history needed before a personal average is shown. */
export const BASELINE_MIN_DAYS = 7;
export const BASELINE_WINDOW_DAYS = 30;

/**
 * Trailing median of a metric over the 30 days before `date` (today excluded).
 * Returns null until at least 7 logged values exist.
 */
export function trailingMedian(
  days: RecoveryDay[],
  date: ISODate,
  pick: (d: RecoveryDay) => number | null,
  windowDays = BASELINE_WINDOW_DAYS,
): { value: number | null; count: number } {
  const from = addDays(date, -windowDays);
  const values: number[] = [];
  for (const d of days) {
    const offset = diffDays(from, d.date);
    if (offset < 0 || diffDays(d.date, date) <= 0) continue;
    const v = pick(d);
    if (v != null) values.push(v);
  }
  if (values.length < BASELINE_MIN_DAYS) return { value: null, count: values.length };
  return { value: median(values), count: values.length };
}

export function lastNDays(days: RecoveryDay[], date: ISODate, n: number): (RecoveryDay | null)[] {
  const byDate = new Map(days.map((d) => [d.date, d]));
  return Array.from({ length: n }, (_, i) => byDate.get(addDays(date, i - n + 1)) ?? null);
}

export function formatSleep(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return `${h}h ${String(m).padStart(2, "0")}m`;
}
