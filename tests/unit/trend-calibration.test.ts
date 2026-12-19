import { describe, expect, it } from "vitest";
import { trendWeight, weeklyRate, paceStatus } from "@/lib/trend";
import { calibrate } from "@/lib/calibration";
import { addDays, dateRange } from "@/lib/dates";
import type { Meal, NutritionDay, WeightEntry } from "@/lib/types";

describe("trend weight", () => {
  it("averages weigh-ins in the 7 days ending on the date, skipping gaps", () => {
    const w: WeightEntry[] = [
      { date: "2027-03-01", lb: 177 },
      { date: "2027-03-03", lb: 176 },
      { date: "2027-03-07", lb: 175 },
    ];
    expect(trendWeight(w, "2027-03-07")).toBe(176);
    expect(trendWeight(w, "2027-03-09")).toBe(175.5);
    expect(trendWeight(w, "2027-02-20")).toBeNull();
  });
  it("computes weekly rate and pace status against 0.4-0.5 lb/week", () => {
    const w = dateRange("2027-02-01", "2027-03-09").map((date, i) => ({ date, lb: 178 - i * (0.45 / 7) }));
    const rate = weeklyRate(w, "2027-03-09")!;
    expect(rate).toBeCloseTo(-0.45, 2);
    expect(paceStatus(rate)).toBe("on pace");
    expect(paceStatus(-1.2)).toBe("faster than plan");
    expect(paceStatus(-0.1)).toBe("slower than plan");
    expect(paceStatus(0.3)).toBe("gaining");
  });
});

describe("calibration", () => {
  const end = "2027-03-09";
  const dates = dateRange(addDays(end, -20), end);
  const weights: WeightEntry[] = dates.map((date, i) => ({ date, lb: 178 - i * 0.07 }));
  const meals: Meal[] = dates.map((date) => ({ id: date, date, mealType: "lunch", name: "x", kcal: 2300, proteinG: 160, carbsG: 200, fatG: 70 }));

  it("waits for 14 fully logged days", () => {
    const days: NutritionDay[] = dates.slice(0, 10).map((date) => ({ date, fullyLogged: true }));
    const r = calibrate(meals, days, weights, end);
    expect(r.ready).toBe(false);
    if (!r.ready) expect(r.fullDays).toBe(10);
  });
  it("estimates maintenance = intake − trend change × 3500 ÷ days", () => {
    const days: NutritionDay[] = dates.map((date) => ({ date, fullyLogged: true }));
    const r = calibrate(meals, days, weights, end);
    expect(r.ready).toBe(true);
    if (r.ready) {
      // Losing 0.07 lb/day → deficit ≈ 245 kcal/day → maintenance ≈ 2545.
      expect(r.maintenance).toBeGreaterThan(2490);
      expect(r.maintenance).toBeLessThan(2600);
      expect(r.suggestedTarget).toBe(Math.round((r.maintenance - 250) / 10) * 10);
    }
  });
  it("ignores days that are not marked fully logged", () => {
    const days: NutritionDay[] = dates.map((date, i) => ({ date, fullyLogged: i % 2 === 0 }));
    const r = calibrate(meals, days, weights, end);
    expect(r.fullDays).toBe(11);
    expect(r.ready).toBe(false);
  });
});
