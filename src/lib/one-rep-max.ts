import type { WorkoutSet } from "./types";
import { round } from "./stats";

/**
 * Epley estimate of a one-rep max from a set: weight × (1 + reps / 30).
 * A single is its own max. Sets above 12 reps are too far from a max to trust.
 */
export function estimateOneRepMax(weightLb: number, reps: number): number | null {
  if (reps <= 0 || weightLb <= 0) return null;
  if (reps === 1) return weightLb;
  if (reps > 12) return null;
  return round(weightLb * (1 + reps / 30), 0);
}

export function bestEstimate(sets: WorkoutSet[]): number | null {
  let best: number | null = null;
  for (const s of sets) {
    const e = estimateOneRepMax(s.weightLb, s.reps);
    if (e != null && (best == null || e > best)) best = e;
  }
  return best;
}

export function topSet(sets: WorkoutSet[]): WorkoutSet | null {
  let best: WorkoutSet | null = null;
  for (const s of sets) {
    if (!best || s.weightLb > best.weightLb || (s.weightLb === best.weightLb && s.reps > best.reps)) best = s;
  }
  return best;
}
