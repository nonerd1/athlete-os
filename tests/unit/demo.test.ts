import { describe, expect, it } from "vitest";
import { generateDemoDataset } from "@/data/demo/generate";
import { trendWeight } from "@/lib/trend";
import { calibrate } from "@/lib/calibration";
import { DEMO_TODAY } from "@/lib/dates";

describe("demo dataset", () => {
  const d = generateDemoDataset();
  it("is deterministic", () => {
    expect(generateDemoDataset()).toEqual(d);
  });
  it("covers Jan 1 → Mar 9 with a few missed weigh-ins", () => {
    expect(d.weights[0]).toEqual({ date: "2027-01-01", lb: 180 });
    expect(d.weights.length).toBe(68 - 3);
    const t = trendWeight(d.weights, DEMO_TODAY)!;
    expect(t).toBeGreaterThan(175.2);
    expect(t).toBeLessThan(176.4);
  });
  it("has one bad-sleep day and a red recovery", () => {
    const bad = d.recovery.find((r) => r.date === "2027-02-20")!;
    expect(bad.sleepMinutes).toBeLessThan(300);
    expect(d.recovery.some((r) => (r.recoveryPct ?? 100) <= 33)).toBe(true);
  });
  it("has about 30 sessions plus two 1RM tests", () => {
    const sessions = d.workouts.filter((w) => w.kind === "session");
    expect(sessions.length).toBeGreaterThanOrEqual(28);
    expect(sessions.length).toBeLessThanOrEqual(36);
    expect(d.workouts.filter((w) => w.kind === "1rm_test")).toHaveLength(2);
  });
  it("has enough fully logged days for a calibration estimate", () => {
    const c = calibrate(d.meals, d.nutritionDays, d.weights, DEMO_TODAY);
    expect(c.ready).toBe(true);
  });
  it("uses only pounds-scale numbers (no kg)", () => {
    expect(d.weights.every((w) => w.lb > 150 && w.lb < 200)).toBe(true);
  });
});
