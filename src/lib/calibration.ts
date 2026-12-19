import { addDays, diffDays, type ISODate } from "./dates";
import { mean, round } from "./stats";
import { trendWeight } from "./trend";
import type { Meal, NutritionDay, WeightEntry } from "./types";

export const CALIBRATION_MIN_DAYS = 14;
export const CALIBRATION_WINDOW_DAYS = 28;
export const KCAL_PER_LB = 3500;
/** Plan deficit: about 250 kcal/day below maintenance. */
export const PLAN_DEFICIT_KCAL = 250;

export type CalibrationResult =
  | { ready: false; fullDays: number; needed: number }
  | {
      ready: true;
      fullDays: number;
      avgIntake: number;
      trendChangeLb: number;
      spanDays: number;
      maintenance: number;
      suggestedTarget: number;
    };

/**
 * Maintenance estimate (WEBSITE_PLAN.md 7.3):
 *   maintenance = average intake − (trend weight change in lb × 3,500 ÷ days)
 * Only days marked "fully logged" count, so half-logged days cannot drag the
 * estimate down. Uses the last 28 days ending on `date`.
 */
export function calibrate(
  meals: Meal[],
  nutritionDays: NutritionDay[],
  weights: WeightEntry[],
  date: ISODate,
): CalibrationResult {
  const from = addDays(date, -(CALIBRATION_WINDOW_DAYS - 1));
  const inWindow = (d: ISODate) => diffDays(from, d) >= 0 && diffDays(d, date) >= 0;

  const fullDates = nutritionDays
    .filter((n) => n.fullyLogged && inWindow(n.date))
    .map((n) => n.date)
    .sort();

  if (fullDates.length < CALIBRATION_MIN_DAYS) {
    return { ready: false, fullDays: fullDates.length, needed: CALIBRATION_MIN_DAYS };
  }

  const totals = fullDates.map((d) => meals.filter((m) => m.date === d).reduce((s, m) => s + m.kcal, 0));
  const avgIntake = mean(totals)!;

  const first = fullDates[0];
  const last = fullDates[fullDates.length - 1];
  const startTrend = trendWeight(weights, first);
  const endTrend = trendWeight(weights, last);
  const spanDays = diffDays(first, last);
  if (startTrend == null || endTrend == null || spanDays <= 0) {
    return { ready: false, fullDays: fullDates.length, needed: CALIBRATION_MIN_DAYS };
  }

  const trendChangeLb = endTrend - startTrend;
  const maintenance = avgIntake - (trendChangeLb * KCAL_PER_LB) / spanDays;
  return {
    ready: true,
    fullDays: fullDates.length,
    avgIntake: Math.round(avgIntake),
    trendChangeLb: round(trendChangeLb, 1),
    spanDays,
    maintenance: Math.round(maintenance / 10) * 10,
    suggestedTarget: Math.round((maintenance - PLAN_DEFICIT_KCAL) / 10) * 10,
  };
}
