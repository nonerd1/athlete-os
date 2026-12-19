import type { ISODate } from "./dates";
import type { Macros, Meal, Targets } from "./types";

export function dayTotals(meals: Meal[], date: ISODate): Macros & { count: number } {
  const day = meals.filter((m) => m.date === date);
  return {
    count: day.length,
    kcal: day.reduce((s, m) => s + m.kcal, 0),
    proteinG: day.reduce((s, m) => s + m.proteinG, 0),
    carbsG: day.reduce((s, m) => s + m.carbsG, 0),
    fatG: day.reduce((s, m) => s + m.fatG, 0),
  };
}

/** Carbs fill whatever calories protein (4 kcal/g) and the fat floor (9 kcal/g) leave. */
export function carbsTarget(t: Targets): number {
  return Math.max(0, Math.round((t.kcal - t.proteinG * 4 - t.fatFloorG * 9) / 4));
}
