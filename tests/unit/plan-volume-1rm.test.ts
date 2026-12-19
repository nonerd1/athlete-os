import { describe, expect, it } from "vitest";
import { glidePath, checkinStatus, daysUntil, currentPhase } from "@/lib/plan-model";
import { weekVolume, plannedSets } from "@/lib/volume";
import { estimateOneRepMax } from "@/lib/one-rep-max";
import { TEMPLATES } from "@/data/templates";
import type { Workout } from "@/lib/types";

describe("plan model", () => {
  it("follows the glide path points", () => {
    expect(glidePath("2027-01-01")).toBe(180);
    expect(glidePath("2027-03-31")).toBe(174);
    expect(glidePath("2027-06-30")).toBe(168);
    expect(glidePath("2027-12-31")).toBe(170);
    expect(glidePath("2028-01-05")).toBeNull();
  });
  it("counts 113 days from the demo date to June 30", () => {
    expect(daysUntil("2027-03-09")).toBe(113);
  });
  it("opens check-ins 7 days before the date", () => {
    expect(checkinStatus("2027-03-31", "2027-03-09", false)).toBe("upcoming");
    expect(checkinStatus("2027-03-31", "2027-03-24", false)).toBe("due");
    expect(checkinStatus("2027-03-31", "2027-04-07", false)).toBe("due");
    expect(checkinStatus("2027-03-31", "2027-04-08", false)).toBe("missed");
    expect(checkinStatus("2027-03-31", "2027-03-09", true)).toBe("done");
  });
  it("knows the phase", () => {
    expect(currentPhase("2027-03-09")?.id).toBe("q1");
    expect(currentPhase("2027-07-01")?.id).toBe("q3");
  });
});

describe("weekly volume", () => {
  const upperA = TEMPLATES.find((t) => t.id === "upper-a")!;
  const mondaySession: Workout = {
    id: "a", date: "2027-03-08", templateId: "upper-a", kind: "session", name: "Upper A", durationMin: 70, strain: 12, notes: "",
    sets: upperA.exercises.flatMap((e) => Array.from({ length: e.sets }, (_, i) => ({ exerciseId: e.exerciseId, setNo: i + 1, weightLb: 50, reps: 10, rir: 2 }))),
  };
  it("compares sets done with sets planned up to today", () => {
    const v = weekVolume(TEMPLATES, [mondaySession], "2027-03-09");
    expect(v.done).toBe(plannedSets(upperA));
    expect(v.plannedToDate).toBe(plannedSets(upperA));
    expect(v.status).toBe("on track");
    expect(v.sessionsPlanned).toBe(4);
  });
  it("is behind when a past session is missing", () => {
    const v = weekVolume(TEMPLATES, [], "2027-03-09");
    expect(v.status).toBe("behind");
  });
});

describe("1RM estimate", () => {
  it("uses Epley and trusts singles", () => {
    expect(estimateOneRepMax(185, 1)).toBe(185);
    expect(estimateOneRepMax(150, 10)).toBe(200);
    expect(estimateOneRepMax(100, 20)).toBeNull();
  });
});
