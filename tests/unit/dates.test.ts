import { describe, expect, it } from "vitest";
import { addDays, diffDays, planWeek, weekdayIndex, startOfWeek, DEMO_TODAY } from "@/lib/dates";

describe("dates", () => {
  it("knows Jan 1, 2027 is a Friday and Jan 4 a Monday", () => {
    expect(weekdayIndex("2027-01-01")).toBe(4);
    expect(weekdayIndex("2027-01-04")).toBe(0);
  });
  it("numbers plan weeks from Mon Jan 4; Jan 1-3 are kickoff (week 0)", () => {
    expect(planWeek("2026-12-31")).toBeNull();
    expect(planWeek("2027-01-01")).toBe(0);
    expect(planWeek("2027-01-03")).toBe(0);
    expect(planWeek("2027-01-04")).toBe(1);
    expect(planWeek("2027-01-10")).toBe(1);
    expect(planWeek("2027-01-11")).toBe(2);
  });
  it("puts the demo date (Tue Mar 9) in week 10", () => {
    expect(weekdayIndex(DEMO_TODAY)).toBe(1);
    expect(planWeek(DEMO_TODAY)).toBe(10);
  });
  it("adds and diffs days across month ends", () => {
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
    expect(diffDays("2027-01-01", "2027-03-09")).toBe(67);
    expect(startOfWeek("2027-03-09")).toBe("2027-03-08");
  });
});
