import { describe, expect, it } from "vitest";
import { blocksFromWorkout, lastSetsFor, prefillBlocks } from "@/lib/workout-prefill";
import type { Template, Workout } from "@/lib/types";

const w = (id: string, date: string, sets: [string, number, number][]): Workout => ({
  id, date, templateId: null, kind: "session", name: id, durationMin: null, strain: null, notes: "",
  sets: sets.map(([exerciseId, weightLb, reps], i) => ({ exerciseId, setNo: i + 1, weightLb, reps, rir: null })),
});

const tpl: Template = { id: "t", name: "T", weekday: "mon", exercises: [{ exerciseId: "bench", sets: 3, repLow: 6, repHigh: 12 }, { exerciseId: "curl", sets: 2, repLow: 8, repHigh: 12 }] };

describe("workout prefill", () => {
  const history = [w("a", "2027-03-01", [["bench", 115, 10], ["bench", 115, 9]]), w("b", "2027-03-05", [["bench", 120, 8]]), w("c", "2027-03-10", [["bench", 130, 6]])];

  it("uses the latest workout before the date", () => {
    expect(lastSetsFor(history, "bench", "2027-03-08").map((s) => s.weightLb)).toEqual([120]);
    expect(lastSetsFor(history, "bench", "2027-03-05")).toHaveLength(2);
    expect(lastSetsFor(history, "curl", "2027-03-08")).toEqual([]);
  });

  it("pads to the template set count and falls back to the low end of the range", () => {
    const blocks = prefillBlocks(tpl, history, "2027-03-08");
    expect(blocks[0].sets).toEqual([
      { weight: "120", reps: "8", rir: "" },
      { weight: "120", reps: "8", rir: "" },
      { weight: "120", reps: "8", rir: "" },
    ]);
    expect(blocks[1].sets).toEqual([{ weight: "", reps: "8", rir: "" }, { weight: "", reps: "8", rir: "" }]);
  });

  it("round-trips a saved workout into blocks in exercise order", () => {
    const b = blocksFromWorkout(w("x", "2027-03-02", [["squat", 135, 8], ["bench", 100, 10], ["squat", 135, 7]]));
    expect(b.map((x) => x.exerciseId)).toEqual(["squat", "bench"]);
    expect(b[0].sets.map((s) => s.reps)).toEqual(["8", "7"]);
  });
});
