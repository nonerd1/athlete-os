import { diffDays, type ISODate } from "./dates";
import type { Template, Workout, WorkoutSet } from "./types";

/** Sets of the most recent workout before `date` that included the exercise. */
export function lastSetsFor(workouts: Workout[], exerciseId: string, date: ISODate, excludeId?: string): WorkoutSet[] {
  let best: Workout | null = null;
  for (const w of workouts) {
    if (w.id === excludeId || diffDays(w.date, date) <= 0) continue;
    if (!w.sets.some((s) => s.exerciseId === exerciseId)) continue;
    if (!best || w.date > best.date) best = w;
  }
  return best ? best.sets.filter((s) => s.exerciseId === exerciseId) : [];
}

export interface DraftSet {
  weight: string;
  reps: string;
  rir: string;
}
export interface DraftBlock {
  exerciseId: string;
  sets: DraftSet[];
}

/** Starting rows for a new workout: last time's numbers, padded to the template's set count. */
export function prefillBlocks(template: Template, workouts: Workout[], date: ISODate): DraftBlock[] {
  return template.exercises.map((te) => {
    const last = lastSetsFor(workouts, te.exerciseId, date);
    const sets: DraftSet[] = [];
    for (let i = 0; i < te.sets; i++) {
      const src = last[i] ?? last[last.length - 1];
      sets.push(src ? { weight: String(src.weightLb), reps: String(src.reps), rir: "" } : { weight: "", reps: String(te.repLow), rir: "" });
    }
    return { exerciseId: te.exerciseId, sets };
  });
}

export function blocksFromWorkout(w: Workout): DraftBlock[] {
  const order: string[] = [];
  for (const s of w.sets) if (!order.includes(s.exerciseId)) order.push(s.exerciseId);
  return order.map((exerciseId) => ({
    exerciseId,
    sets: w.sets
      .filter((s) => s.exerciseId === exerciseId)
      .sort((a, b) => a.setNo - b.setNo)
      .map((s) => ({ weight: String(s.weightLb), reps: String(s.reps), rir: s.rir == null ? "" : String(s.rir) })),
  }));
}
