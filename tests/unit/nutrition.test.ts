import { describe, expect, it } from "vitest";
import { carbsTarget, dayTotals } from "@/lib/nutrition";

describe("nutrition", () => {
  it("carbs are the calorie remainder", () => {
    // 2200 - 160*4 - 60*9 = 1020 kcal -> 255 g
    expect(carbsTarget({ kcal: 2200, proteinG: 160, fatFloorG: 60, kcalIsPlaceholder: true })).toBe(255);
    expect(carbsTarget({ kcal: 800, proteinG: 160, fatFloorG: 60, kcalIsPlaceholder: true })).toBe(0);
  });
  it("totals one day only", () => {
    const m = (date: string, kcal: number) => ({ id: date + kcal, date, mealType: "lunch" as const, name: "x", kcal, proteinG: 10, carbsG: 5, fatG: 2 });
    const t = dayTotals([m("2027-03-09", 500), m("2027-03-09", 300), m("2027-03-08", 900)], "2027-03-09");
    expect(t).toEqual({ count: 2, kcal: 800, proteinG: 20, carbsG: 10, fatG: 4 });
  });
});
